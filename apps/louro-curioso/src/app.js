(() => {
  const ler = id => JSON.parse(document.getElementById(id).textContent);
  const dados = ler('dados'), audios = new Set(ler('audios'));
  const tela = document.getElementById('tela');
  const CHAVE = 'louro-curioso:v1';
  const CORES = ['#E4312B', '#1B4FD8', '#FFFFFF', '#F2701D', '#0B7A3B'];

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

  /* ---------- O Louro: cada acerto pinta uma pena da cauda ---------- */
  function louro(penas = [1, 1, 1, 1, 1], humor = '') {
    const cauda = [2, 1, 3, 0, 4].map(i => `<path class="pena${penas[i] ? ' tem' : ''}" style="--cor:${CORES[i]}"
      transform="translate(120 232) rotate(${32 - i * 16})" d="M0 0C-19 42-20 118 0 160C20 118 19 42 0 0Z"/>`).join('');
    const total = penas.filter(Boolean).length;
    return `<svg class="louro ${humor}" viewBox="0 0 240 400" role="img" aria-label="Louro com ${total} de 5 penas na cauda">
      <g>${cauda}</g>
      <path d="M120 62C62 62 50 130 57 182c6 44 38 66 63 66s57-22 63-66c7-52-5-120-63-120Z" fill="#0B7A3B"/>
      <path d="M120 142c-26 0-38 26-36 52 2 28 20 48 36 48s34-20 36-48c2-26-10-52-36-52Z" fill="#F7E04B"/>
      <path d="M62 126c-22 30-22 78 6 104 14-30 16-72-6-104Z" fill="#1B4FD8"/>
      <path d="M178 126c22 30 22 78-6 104-14-30-16-72 6-104Z" fill="#1B4FD8"/>
      <rect x="8" y="244" width="224" height="15" rx="7.5" fill="#7A3E12"/>
      <path d="M96 240v20m10-20v20m28-20v20m10-20v20" stroke="#2B3A33" stroke-width="7" stroke-linecap="round"/>
      <g class="cabeca">
        <path d="M108 40C98 22 102 10 108 4c4 8 10 12 12 22 4-10 12-14 20-16 0 12-6 24-14 32Z" fill="#E4312B"/>
        <circle cx="120" cy="86" r="54" fill="#12964B"/>
        <path d="M76 56a54 54 0 0 1 88 0c-24 12-64 12-88 0Z" fill="#6FD3F2"/>
        <circle cx="97" cy="86" r="21" fill="#fff"/><circle cx="143" cy="86" r="21" fill="#fff"/>
        <g class="olhos" fill="#0A3322"><circle cx="100" cy="87" r="10"/><circle cx="140" cy="87" r="10"/></g>
        <circle cx="103" cy="83" r="3.5" fill="#fff"/><circle cx="143" cy="83" r="3.5" fill="#fff"/>
        <path class="bico" d="M110 120c4 14 16 14 20 0Z" fill="#1F2A26"/>
        <path d="M102 106c0-20 36-20 36 0 0 16-12 24-18 32-6-8-18-16-18-32Z" fill="#33413B"/>
        <path d="M158 104l25 30" stroke="#7A3E12" stroke-width="10" stroke-linecap="round"/>
        <circle cx="143" cy="86" r="25" fill="none" stroke="#7A3E12" stroke-width="6"/>
      </g></svg>`;
  }

  /* ---------- Telas ---------- */
  function mostrar(html, classe) {
    tocador.pause();
    tela.className = classe;
    tela.innerHTML = html;
    scrollTo(0, 0);
    tela.querySelector('h1').focus({ preventScroll: true });
  }

  function inicio() {
    const oi = dados.falas.find(f => f.id === 'oi');
    mostrar(`
      <header>
        <h1 tabindex="-1">Louro Curioso</h1>
        <p class="pontos"><b>${estado.pontos}</b> pontos</p>
      </header>
      <div class="palco">${louro()}<div class="fala"><p>${oi.texto}</p>${botaoOuvir(daAlison('oi'), 'Ouvir')}</div></div>
      <nav class="asa" aria-label="Mundos">${dados.mundos.map(m => {
        const ok = liberado(m), r = estado.recordes[m.id];
        return `<button class="mundo${ok ? '' : ' fechado'}" style="--cor:${m.cor}" data-mundo="${m.id}">
          <span>${m.nome}</span>
          <small>${ok ? (r ? `Recorde: ${r} de ${dados.rodada} penas` : 'Jogar') : 'Peça a um adulto para abrir'}</small>
        </button>`;
      }).join('')}</nav>
      <footer><button class="simples" data-pais>Área dos Pais</button></footer>`, 'inicio');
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
    jogo = { mundo, perguntas: embaralhar(mundo.perguntas).slice(0, dados.rodada), n: 0, penas: [], ganhos: 0 };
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
      <header>
        <button class="simples" data-inicio>Sair</button>
        <p>${jogo.mundo.nome}</p>
        <p class="pontos"><b>${estado.pontos}</b> pontos</p>
      </header>
      <div class="palco">${louro(jogo.penas)}</div>
      <section class="pergunta">
        <div class="figura">${figura}</div>
        <p class="passo">Pergunta ${jogo.n + 1} de ${jogo.perguntas.length}</p>
        <h1 tabindex="-1">${q.pergunta}</h1>
        <div class="opcoes">${jogo.opcoes.map((o, i) => `<button class="opcao" data-opcao="${i}">${o}</button>`).join('')}</div>
        <div class="ajuda">${botaoOuvir(som, 'Ouvir pergunta')}<button class="simples" data-dica>Quero uma dica</button></div>
        <div class="retorno" role="status"></div>
      </section>`, 'quiz');
    tela.style.setProperty('--cor', jogo.mundo.cor);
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
    jogo.penas.push(certo);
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
    tela.querySelector('.palco').innerHTML = louro(jogo.penas, certo ? 'feliz' : 'pensa');
    const ultima = jogo.n + 1 === jogo.perguntas.length;
    const retorno = tela.querySelector('.retorno');
    retorno.innerHTML = `
      <h2>${certo ? `Isso! Mais ${ganho} pontos.` : 'Quase! Agora você já sabe.'}</h2>
      <p>${q.curiosidade}</p>
      <button class="botao" data-proxima>${ultima ? 'Ver minha cauda' : 'Próxima pergunta'}</button>`;
    tocar(daAlison(`${q.id}-curiosidade`));
    retorno.querySelector('button').focus({ preventScroll: true });
    retorno.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  function fim() {
    const penas = jogo.penas.filter(Boolean).length, total = jogo.perguntas.length;
    estado.recordes[jogo.mundo.id] = Math.max(estado.recordes[jogo.mundo.id] || 0, penas);
    salvar();
    const fala = dados.falas.find(f => f.id === (penas === total ? 'fim-otimo' : penas * 2 >= total ? 'fim-bom' : 'fim-tente'));
    mostrar(`
      <div class="palco">${louro(jogo.penas, 'feliz')}</div>
      <section>
        <h1 tabindex="-1">${fala.texto}</h1>
        <p>Você ganhou ${penas} de ${total} penas e ${jogo.ganhos} pontos.</p>
        <button class="botao" data-mundo="${jogo.mundo.id}">Jogar de novo</button>
        <button class="simples" data-inicio>Escolher outro mundo</button>
      </section>`, 'fim');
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
