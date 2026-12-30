/* Área dos Pais: a compra e qualquer link externo ficam atrás de uma conta de somar.
   A trava volta sempre que a janela fecha.
   Uso: AreaDosPais.iniciar({ loja, tem, comprar, zerar }) e depois AreaDosPais.abrir(). */
window.AreaDosPais = (() => {
  // Só no computador de quem desenvolve: permite testar os mundos pagos sem pagamento real.
  const TESTE = location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname);
  const sorteio = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  let cfg, janela, aoAcertar, soma;

  function iniciar(opcoes) {
    cfg = opcoes;
    janela = document.createElement('dialog');
    janela.className = 'pais';
    janela.setAttribute('aria-labelledby', 'pais-titulo');
    document.body.append(janela);
    janela.addEventListener('close', () => { janela.innerHTML = ''; aoAcertar = null; });
    janela.addEventListener('submit', conferir);
    janela.addEventListener('click', clicar);
    // Rede de segurança: nenhum link externo do app abre sem passar pela conta.
    for (const tipo of ['click', 'auxclick']) document.addEventListener(tipo, e => {
      const a = e.target.closest('a[href]');
      if (!a || a.origin === location.origin || janela.contains(a)) return;
      e.preventDefault();
      pedirConta(() => { janela.close(); window.open(a.href, '_blank', 'noopener'); });
    }, true);
  }

  const abrir = () => pedirConta(mostrarLoja);

  function pedirConta(depois) {
    aoAcertar = depois;
    janela.innerHTML = `
      <button class="fechar" type="button" data-acao="fechar">Fechar</button>
      <h2 id="pais-titulo">Área dos Pais</h2>
      <p>Esta parte é para adultos. Resolva a conta para entrar.</p>
      <form>
        <label for="conta"></label>
        <input id="conta" inputmode="numeric" autocomplete="off" required aria-describedby="conta-erro">
        <button class="botao" type="submit">Entrar</button>
        <p id="conta-erro" class="erro" role="alert"></p>
      </form>`;
    novaConta();
    if (!janela.open) janela.showModal();
    janela.querySelector('input').focus();
  }

  function novaConta() {
    const a = sorteio(4, 9), b = sorteio(3, 9);
    soma = a + b;
    janela.querySelector('label').textContent = `${a} + ${b} = ?`;
  }

  function conferir(e) {
    e.preventDefault();
    const campo = janela.querySelector('#conta');
    if (campo.value.trim() === String(soma)) return aoAcertar();
    novaConta();
    campo.value = '';
    campo.focus();
    janela.querySelector('#conta-erro').textContent = 'Não é esse o resultado. Tente a nova conta.';
  }

  function mostrarLoja() {
    const algumaVenda = cfg.loja.produtos.some(p => p.checkout.startsWith('https://'));
    janela.innerHTML = `
      <button class="fechar" type="button" data-acao="fechar">Fechar</button>
      <h2 id="pais-titulo" tabindex="-1">Área dos Pais</h2>
      <p>Animais &amp; Natureza e Bandeiras &amp; Países são grátis. Os outros mundos são de compra única, no Pix ou no cartão, sem mensalidade.</p>
      ${algumaVenda ? '' : '<p class="aviso">As vendas ainda não começaram.</p>'}
      <ul class="produtos">${cfg.loja.produtos.map(produto).join('')}</ul>
      <h3>Privacidade</h3>
      <p>O app não pede cadastro e não envia dados da criança. Pontos e compras ficam só neste aparelho.</p>
      <button class="simples" type="button" data-acao="zerar">Zerar a pontuação</button>
      <p class="retorno" role="status"></p>`;
    janela.scrollTop = 0;
    janela.querySelector('h2').focus();
  }

  function produto(p) {
    let acao = '';
    if (cfg.tem(p)) acao = '<strong class="tem">Liberado</strong>';
    else {
      if (p.checkout.startsWith('https://')) {
        acao = `<a class="botao" href="${p.checkout}" target="_blank" rel="noopener">Comprar</a>`;
      }
      if (TESTE) acao += `<button class="simples" type="button" data-acao="comprar" data-id="${p.id}">Simular compra (teste)</button>`;
    }
    return `<li><div><h3>${p.nome}</h3><p>${p.descricao}</p></div><b class="preco">${p.preco}</b><div class="acoes">${acao}</div></li>`;
  }

  function clicar(e) {
    const alvo = e.target.closest('[data-acao]');
    if (!alvo) return;
    const { acao, id } = alvo.dataset;
    if (acao === 'fechar') janela.close();
    if (acao === 'comprar' && TESTE) { cfg.comprar(id); mostrarLoja(); }
    if (acao === 'zerar') {
      if (!alvo.dataset.certeza) {
        alvo.dataset.certeza = '1';
        alvo.textContent = 'Toque de novo para confirmar';
        return;
      }
      cfg.zerar();
      alvo.remove();
      janela.querySelector('.retorno').textContent = 'Pontuação zerada.';
    }
  }

  return { iniciar, abrir };
})();
