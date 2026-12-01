const SABORE = window.SABORE ||= {};
/* =========================================================
   MODELO DE TELA — copie este arquivo para criar uma tela nova

   1. Copie para screens/NN-nome.js (ex.: 06-busca.js)
   2. Troque rota, numero, titulo e aba (veja a lista em router.js)
   3. Escreva o HTML em render() usando os componentes de SABORE.ui
   4. Se a tela tiver campos/botões com lógica, use mount()
   5. Adicione <script src="js/screens/NN-nome.js"></script> no index.html
   6. Passe pelo checklist de acessibilidade do plano antes do commit

   Regras rápidas:
   - Toda tela tem UM <h1> (o SABORE.ui.topo já cria)
   - Use <button> para ações e <a href="#/..."> para navegar
   - Ícone sozinho precisa de aria-label
   - Texto digitado pelo usuário passa por SABORE.ui.esc()
   ========================================================= */
SABORE.router.tela({
  rota: "/exemplo",          // ex.: "/restaurante/:id/cardapio"
  numero: 0,
  titulo: "Título da tela",
  aba: "inicio",             // "inicio" | "busca" | "favoritos" | "perfil"
  // semAbas: true,          // esconde a barra de abas (splash, onboarding)

  render(params, query) {
    const ui = SABORE.ui;
    return `
      ${ui.topo("Título da tela")}
      <div class="tela">
        <p>Conteúdo da tela.</p>
        <button type="button" class="btn btn-primario btn-bloco" id="acao">Ação principal</button>
      </div>`;
  },

  mount(params, query, raiz) {
    raiz.querySelector("#acao").addEventListener("click", () => {
      SABORE.router.anunciar("Ação realizada");
    });
  }
});
