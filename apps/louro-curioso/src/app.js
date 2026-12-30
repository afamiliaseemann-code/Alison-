(() => {
  const ler = id => JSON.parse(document.getElementById(id).textContent);
  const dados = ler('dados'), audios = new Set(ler('audios'));
  const tela = document.getElementById('tela');
  const CHAVE = 'louro-curioso:v1';

  /* ---------- Estado, salvo só neste aparelho ---------- */
  const estado = { pontos: 0, recordes: {}, compras: [] };
  try { Object.assign(estado, JSON.parse(localStorage.getItem(CHAVE))); } catch { /* começa do zero */ }
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* modo privado */ } };

  const tem = p => estado.compras.some(id => id === p.id || cobreTudo(id));
  const cobreTudo = id => dados.loja.produtos.some(p => p.id === id && p.mundos.includes('*'));
  const liberado = m => m.gratis || estado.compras.some(id =>
    dados.loja.produtos.some(p => p.id === id && (p.mundos.includes('*') || p.mundos.includes(m.id))));

  /* ---------- Áudio: só arquivos prontos, nada é gerado na hora ---------- */
  const tocador = new Audio();
  const daAlison = nome => `assets/audio/alison/${nome}.mp3`;
  function tocar(arquivo) {
    tocador.pause();
    if (!audios.has(arquivo)) return;
    tocador.src = arquivo;
    tocador.play().catch(() => { /* sem som, o texto continua na tela */ });
  }
  const botaoOuvir = (arquivo, texto) => audios.has(arquivo)
    ? `<button class="simples" data-ouvir="${arquivo}">${texto}</button>` : '';

  /* ---------- O Loro e o placar da rodada ---------- */
  const loro = (pose, humor = '') => `<div class="palco"><img class="loro ${humor}" src="assets/img/loro-${pose}.webp"
    width="${pose === 'fala' ? 880 : 656}" height="${pose === 'fala' ? 890 : 636}" alt="Loro Curioso"></div>`;

  function passos() {
    return `<ol class="passos" aria-label="Pergunta ${Math.min(jogo.n + 1, jogo.perguntas.length)} de ${jogo.perguntas.length}">${jogo.perguntas.map((_, i) => {
      const r = jogo.respostas[i];
      const [classe, texto] = r === true ? ['acertou', 'certa'] : r === false ? ['errou', 'errada'] : i === jogo.n ? ['atual', 'atual'] : ['', 'a seguir'];
      return `<li class="${classe}" aria-label="${i + 1}, ${texto}">${i + 1}</li>`;
    }).join('')}</ol>`;
  }

  const CONFETE = ['#FFD02F', '#FF6B1A', '#E8213B', '#48B5F2', '#fff', '#12A150'];
  const confete = () => `<div class="confete" aria-hidden="true">${Array.from({ length: 36 }, (_, i) =>
    `<i style="left:${Math.random() * 100}%;background:${CONFETE[i % 6]};--atraso:${Math.random() * .5}s;--giro:${Math.random() * 900 - 450}deg"></i>`).join('')}</div>`;

  /* ---------- Telas ---------- */
  function mostrar(html, classe, fundo) {
    tocador.pause();
    document.body.className = fundo;
    tela.className = classe;
    tela.innerHTML = html;
    scrollTo(0, 0);
    tela.querySelector('h1').focus({ preventScroll: true });
  }

  function cartaoMundo(m) {
    const ok = liberado(m), r = estado.recordes[m.id];
    return `<button class="mundo" data-mundo="${m.id}" style="--cor:${m.cor}">
      <span class="quadro" aria-hidden="true">${m.emoji}</span><b>${m.nome}</b>
      <small>${ok ? (r ? `Recorde: ${r} de ${dados.rodada}` : 'Jogar') : 'Peça a um adulto'}</small>
      ${ok ? '' : '<i class="cadeado" role="img" aria-label="Bloqueado">🔒</i>'}</button>`;
  }

  function inicio() {
    const oi = dados.falas.find(f => f.id === 'oi');
    const grupo = gratis => dados.mundos.filter(m => m.gratis === gratis).map(cartaoMundo).join('');
    mostrar(`
      <header><p class="pontos"><b>${estado.pontos}</b> pontos</p><button class="simples" data-pais>Área dos Pais</button></header>
      <h1 tabindex="-1">Loro <span>Curioso</span></h1>
      <p class="fala">Escolha um mundo e vamos descobrir coisas! ${botaoOuvir(daAlison('oi'), 'Ouvir')}</p>
      <nav aria-label="Mundos"><div class="gratis">${grupo(true)}</div><div class="pagos">${grupo(false)}</div></nav>
      ${loro('fala')}`, 'inicio', 'laranja');
  }

  const embaralhar = lista => {
    const l = [...lista];
    for (let i = l.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [l[i], l[j]] = [l[j], l[i]];
    }
    return l;
  };

  let jogo;
  function comecar(mundo) {
    jogo = { mundo, perguntas: embaralhar(mundo.perguntas).slice(0, dados.rodada), n: 0, respostas: [], ganhos: 0 };
    perguntar();
  }

  function perguntar() {
    const q = jogo.perguntas[jogo.n];
    jogo.comDica = jogo.respondida = false;
    jogo.opcoes = embaralhar([q.certa, ...q.erradas]);
    const som = daAlison(q.audioPergunta || `${q.id}-pergunta`);
    const figura = q.imagem.bandeira
      ? `<svg class="bandeira" viewBox="0 0 90 60" role="img" aria-label="Bandeira para adivinhar">${q.imagem.bandeira}</svg>`
      : `<span class="emoji" aria-hidden="true">${q.imagem.emoji}</span>`;
    mostrar(`
      <header><button class="simples" data-inicio>Sair</button><p class="pontos"><b>${estado.pontos}</b> pontos</p></header>
      <section>
        <p class="faixa">${jogo.mundo.nome}</p>
        ${passos()}
        <div class="figura">${figura}</div>
        <h1 tabindex="-1">${q.pergunta}</h1>
        <div class="opcoes">${jogo.opcoes.map((o, i) => `<button class="opcao" data-opcao="${i}">${o}</button>`).join('')}</div>
        <div class="ajuda">${botaoOuvir(som, 'Ouvir pergunta')}<button class="simples" data-dica>Quero uma dica</button></div>
        <div class="retorno" role="status"></div>
      </section>
      ${loro('quieto')}`, 'quiz', 'azul');
    tocar(som);
  }

  function darDica() {
    const q = jogo.perguntas[jogo.n];
    jogo.comDica = true;
    tela.querySelector('[data-dica]').remove();
    tela.querySelector('.retorno').innerHTML = `<p><b>Dica:</b> ${q.dica}</p>`;
    tocar(`assets/audio/dicas/${q.id}.mp3`);
  }

  function responder(i) {
    if (jogo.respondida) return;
    jogo.respondida = true;
    const q = jogo.perguntas[jogo.n], certo = jogo.opcoes[i] === q.certa;
    const ganho = certo ? dados.pontos[jogo.comDica ? 'comDica' : 'acerto'] : 0;
    jogo.respostas.push(certo);
    jogo.ganhos += ganho;
    estado.pontos += ganho;
    salvar();
    tela.querySelectorAll('.opcao').forEach((b, k) => {
      b.disabled = true;
      if (jogo.opcoes[k] === q.certa) { b.classList.add('certa'); b.insertAdjacentHTML('beforeend', '<small>Certa</small>'); }
      else if (k === i) { b.classList.add('errada'); b.insertAdjacentHTML('beforeend', '<small>Sua resposta</small>'); }
    });
    tela.querySelector('.ajuda').remove();
    tela.querySelector('.pontos b').textContent = estado.pontos;
    document.body.className = certo ? 'verde' : 'rosa';
    tela.querySelector('.passos').outerHTML = passos();
    tela.querySelector('.palco').outerHTML = loro(certo ? 'fala' : 'quieto', certo ? 'feliz' : 'pensa');
    if (certo) tela.insertAdjacentHTML('beforeend', confete());
    const ultima = jogo.n + 1 === jogo.perguntas.length;
    const retorno = tela.querySelector('.retorno');
    retorno.innerHTML = `
      <h2>${certo ? `Acertou! Mais ${ganho} pontos` : 'Quase! Agora você já sabe'}</h2>
      <p>${q.curiosidade}</p>
      <button class="botao" data-proxima>${ultima ? 'Ver resultado' : 'Próxima pergunta'}</button>`;
    tocar(daAlison(`${q.id}-curiosidade`));
    retorno.querySelector('button').focus({ preventScroll: true });
    retorno.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function fim() {
    const certas = jogo.respostas.filter(Boolean).length, total = jogo.perguntas.length;
    estado.recordes[jogo.mundo.id] = Math.max(estado.recordes[jogo.mundo.id] || 0, certas);
    salvar();
    const fala = dados.falas.find(f => f.id === (certas === total ? 'fim-otimo' : certas * 2 >= total ? 'fim-bom' : 'fim-tente'));
    mostrar(`
      <section>
        <p class="faixa">${jogo.mundo.nome}</p>
        ${passos()}
        <h1 tabindex="-1">${fala.texto}</h1>
        <p class="placar">${certas} de ${total} certas, ${jogo.ganhos} pontos</p>
        <button class="botao" data-mundo="${jogo.mundo.id}">Jogar de novo</button>
        <button class="simples" data-inicio>Escolher outro mundo</button>
      </section>
      ${loro('fala', 'feliz')}${certas * 2 >= total ? confete() : ''}`, 'fim', 'laranja');
    tocar(daAlison(fala.id));
  }

  /* ---------- Toques ---------- */
  tela.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.ouvir) tocar(d.ouvir);
    else if (d.mundo) {
      const m = dados.mundos.find(x => x.id === d.mundo);
      liberado(m) ? comecar(m) : AreaDosPais.abrir();
    }
    else if ('pais' in d) AreaDosPais.abrir();
    else if ('inicio' in d) inicio();
    else if ('dica' in d) darDica();
    else if (d.opcao) responder(+d.opcao);
    else if ('proxima' in d) { jogo.n++; jogo.n < jogo.perguntas.length ? perguntar() : fim(); }
  });

  AreaDosPais.iniciar({
    loja: dados.loja, tem,
    comprar(id) { if (!estado.compras.includes(id)) estado.compras.push(id); salvar(); inicio(); },
    zerar() { estado.pontos = 0; estado.recordes = {}; salvar(); inicio(); },
  });
  inicio();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
})();
