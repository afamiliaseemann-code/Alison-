(() => {
  const ler = id => JSON.parse(document.getElementById(id).textContent);
  const dados = ler('dados'), audios = new Set(ler('audios'));
  const tela = document.getElementById('tela');
  const CHAVE = 'fluentinho:v1';
  // Só no computador de quem desenvolve: permite testar o Pro sem pagamento real.
  const TESTE = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);

  /* ---------- Estado, salvo só neste aparelho ----------
     sabe[idioma][cartão]: true = já sei, false = na revisão */
  const estado = { idioma: 'en', sabe: {}, pro: false };
  try { Object.assign(estado, JSON.parse(localStorage.getItem(CHAVE))); } catch { /* começa do zero */ }
  const salvar = () => { try { localStorage.setItem(CHAVE, JSON.stringify(estado)); } catch { /* modo privado */ } };

  const idioma = () => dados.idiomas.find(i => i.id === estado.idioma);
  const sabe = () => estado.sabe[estado.idioma] ||= {};
  const temas = [...dados.licoes, ...dados.trilhas];
  const pago = tema => dados.trilhas.includes(tema);
  const paraRever = () => temas.flatMap(t => t.cartoes).filter(c => sabe()[c.id] === false);

  /* ---------- Áudio: só arquivos prontos, nada é gerado na hora ---------- */
  const tocador = new Audio();
  const somFrase = c => `assets/audio/${estado.idioma}/${c.id}.mp3`;
  const somDica = c => `assets/audio/dicas/${c.id}-${estado.idioma}.mp3`;
  const somAlison = tema => `assets/audio/alison/${tema.id}.mp3`;
  function tocar(arquivo) {
    tocador.pause();
    if (!audios.has(arquivo)) return;
    tocador.src = arquivo;
    tocador.play().catch(() => { /* sem som, o texto continua na tela */ });
  }
  const botaoOuvir = (arquivo, texto) => audios.has(arquivo)
    ? `<button class="simples" data-ouvir="${arquivo}">${texto}</button>` : '';

  /* ---------- Telas ---------- */
  function mostrar(html, classe) {
    tocador.pause();
    tela.className = `${classe} ${estado.idioma}`;
    tela.innerHTML = html;
    scrollTo(0, 0);
    tela.querySelector('h1').focus({ preventScroll: true });
  }

  function dose(tema) {
    const total = tema.cartoes.length, feitos = tema.cartoes.filter(c => sabe()[c.id]).length;
    const fechado = pago(tema) && !estado.pro;
    return `<li><button class="dose${fechado ? ' fechada' : ''}" style="--feito:${fechado ? 0 : feitos / total * 100}%" data-tema="${tema.id}">
      <span>${tema.titulo}</span><small>${fechado ? 'Pro' : `${feitos} de ${total}`}</small></button></li>`;
  }

  function inicio() {
    const n = paraRever().length;
    mostrar(`
      <header>
        <div><h1 tabindex="-1">Fluentinho</h1><p>Um pouquinho por dia, fluentinho um dia.</p></div>
        <img src="assets/img/oi.webp" width="640" height="588" alt="Lingo, o cérebro de óculos, acenando">
      </header>
      <div class="pilulas" role="group" aria-label="Idioma">${dados.idiomas.map(i =>
        `<button class="pilula ${i.id}" data-idioma="${i.id}" aria-pressed="${i.id === estado.idioma}"><b>${i.id.toUpperCase()}</b><span>${i.nome}</span></button>`).join('')}</div>
      <section><h2>Primeiras lições</h2><p>Grátis em todos os idiomas.</p>
        <ul>${dados.licoes.map(dose).join('')}</ul></section>
      <section><h2>Trilhas</h2><p>Frases para situações de verdade${estado.pro ? '.' : ', no Fluentinho Pro.'}</p>
        <ul>${dados.trilhas.map(dose).join('')}</ul></section>
      <section><h2>Revisão</h2>
        <p>${n ? `${n} ${n === 1 ? 'cartão espera' : 'cartões esperam'} por você em ${idioma().nome.toLowerCase()}.` : 'Os cartões que você marcar com “Rever” aparecem aqui.'}</p>
        ${n ? `<button class="botao" data-revisao>${estado.pro ? 'Revisar agora' : 'Revisar com o Pro'}</button>` : ''}</section>
      ${estado.pro ? `<p class="rodape">Fluentinho Pro ativo.${TESTE ? ' <button class="simples" data-pro="nao">Voltar ao grátis (teste)</button>' : ''}</p>` : ''}`, 'inicio');
  }

  let aula;
  function abrir(tema) {
    if (pago(tema) && !estado.pro) return telaPro(`A trilha ${tema.titulo} faz parte do Pro.`);
    aula = { tema, titulo: tema.titulo, cartoes: tema.cartoes, n: 0, acertos: 0 };
    const som = somAlison(tema);
    mostrar(`
      <button class="simples" data-inicio>Voltar</button>
      <img src="assets/img/oi.webp" width="640" height="588" alt="">
      <h1 tabindex="-1">${tema.titulo}</h1>
      <p>${tema.abertura}</p>
      ${botaoOuvir(som, 'Ouvir')}
      <button class="botao" data-comecar>Começar em ${idioma().nome.toLowerCase()}</button>`, 'abertura');
    tocar(som);
  }

  function revisar() {
    if (!estado.pro) return telaPro('A revisão faz parte do Pro.');
    aula = { titulo: 'Revisão', cartoes: paraRever(), n: 0, acertos: 0 };
    cartao();
  }

  function cartao() {
    const c = aula.cartoes[aula.n], total = aula.cartoes.length;
    mostrar(`
      <div class="topo"><button class="simples" data-inicio>Sair</button>
        <div class="progresso" role="img" aria-label="Cartão ${aula.n + 1} de ${total}"><i style="width:${(aula.n + 1) / total * 100}%"></i></div>
        <span aria-hidden="true">${aula.n + 1} de ${total}</span></div>
      <div class="cartao">
        <img src="assets/img/pensando.webp" width="555" height="640" alt="">
        <h1 tabindex="-1" lang="${idioma().htmlLang}">${c[estado.idioma]}</h1>
        ${botaoOuvir(somFrase(c), 'Ouvir de novo')}
        <div class="verso" role="status"></div>
      </div>
      <div class="acoes"><button class="botao" data-virar>Ver tradução</button></div>`, 'estudo');
    tocar(somFrase(c));
  }

  function virar() {
    const c = aula.cartoes[aula.n], dica = c.dica?.[estado.idioma];
    tela.querySelector('.cartao').classList.add('virado');
    tela.querySelector('.cartao img').src = 'assets/img/oi.webp';
    tela.querySelector('.verso').innerHTML = `<p class="traducao">${c.pt}</p>
      ${dica ? `<p class="dica">${dica}</p>${botaoOuvir(somDica(c), 'Ouvir dica')}` : ''}`;
    tela.querySelector('.acoes').innerHTML = `<button class="botao claro" data-sei="nao">Rever</button><button class="botao" data-sei="sim">Já sei</button>`;
    tela.querySelector('[data-sei=sim]').focus({ preventScroll: true });
  }

  function marcar(sei) {
    sabe()[aula.cartoes[aula.n].id] = sei;
    if (sei) aula.acertos++;
    salvar();
    ++aula.n < aula.cartoes.length ? cartao() : fim();
  }

  function fim() {
    const total = aula.cartoes.length, rever = total - aula.acertos;
    const proximo = aula.tema && temas[temas.indexOf(aula.tema) + 1];
    mostrar(`
      <img src="assets/img/${aula.acertos ? 'oi' : 'susto'}.webp" width="640" height="588" alt="">
      <h1 tabindex="-1">${aula.acertos ? 'Mais um neurônio desbloqueado!' : 'Calma, o Lingo também esqueceu.'}</h1>
      <p>Você já sabe ${aula.acertos} de ${total} em ${aula.titulo}.${rever ? ` ${rever === 1 ? 'Um cartão foi' : `${rever} cartões foram`} para a revisão.` : ''}</p>
      ${proximo ? `<button class="botao" data-tema="${proximo.id}">Ir para ${proximo.titulo}</button>` : ''}
      ${aula.tema ? `<button class="simples" data-tema="${aula.tema.id}">Repetir a lição</button>` : ''}
      <button class="simples" data-inicio>Voltar ao início</button>`, 'fim');
  }

  function telaPro(motivo) {
    mostrar(`
      <button class="simples" data-inicio>Voltar</button>
      <img src="assets/img/pensando.webp" width="555" height="640" alt="">
      <h1 tabindex="-1">Fluentinho Pro</h1>
      <p>${motivo} Com ele você abre, em inglês, alemão e francês:</p>
      <ul class="inclui"><li>As trilhas ${dados.trilhas.map(t => t.titulo).join(', ').replace(/, ([^,]*)$/, ' e $1')}</li>
        <li>Os flashcards de revisão com o que você marcou para rever</li></ul>
      <fieldset><legend>Escolha o plano</legend>${dados.pro.planos.map((p, i) => `
        <label class="plano"><input type="radio" name="plano" value="${p.id}"${i ? '' : ' checked'}><span>${p.nome}</span><b>${p.preco}</b><small>${p.periodo}</small></label>`).join('')}</fieldset>
      <button class="botao" data-assinar>Assinar</button>
      <p class="aviso" role="status"></p>
      ${TESTE ? '<button class="simples" data-pro="sim">Simular assinatura (teste)</button>' : ''}`, 'pro');
  }

  function assinar() {
    const plano = dados.pro.planos.find(p => p.id === tela.querySelector('[name=plano]:checked').value);
    if (plano.checkout.startsWith('https://')) location.href = plano.checkout;
    else tela.querySelector('.aviso').textContent = 'As assinaturas ainda não começaram. As três primeiras lições continuam grátis.';
  }

  /* ---------- Toques ---------- */
  tela.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.ouvir) tocar(d.ouvir);
    else if (d.idioma) {
      estado.idioma = d.idioma; salvar(); inicio();
      tela.querySelector(`[data-idioma=${d.idioma}]`).focus({ preventScroll: true });
    }
    else if (d.tema) abrir(temas.find(t => t.id === d.tema));
    else if (d.sei) marcar(d.sei === 'sim');
    else if (d.pro && TESTE) { estado.pro = d.pro === 'sim'; salvar(); inicio(); }
    else if ('inicio' in d) inicio();
    else if ('comecar' in d) cartao();
    else if ('virar' in d) virar();
    else if ('revisao' in d) revisar();
    else if ('assinar' in d) assinar();
  });

  inicio();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
})();
