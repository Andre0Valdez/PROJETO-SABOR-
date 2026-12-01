const SABORE = window.SABORE ||= {};
/* =========================================================
   Saborê — Estado do app (favoritos, filtros, preferências)
   Fica salvo no navegador (localStorage). Se o navegador
   bloquear, o app continua funcionando só na memória.
   ========================================================= */
window.SABORE = window.SABORE || {};

SABORE.estado = (function () {
  const CHAVE = "sabore-v1";
  const padrao = {
    nome: "",                 // nome do usuário (opcional, visitante por padrão)
    local: "Centro",          // região escolhida na tela 03
    preferencias: [],         // culinárias preferidas (tela 19 — Perfil)
    favoritos: [],            // ids de restaurantes
    buscasRecentes: [],       // últimas 5 buscas
    filtros: {},              // último conjunto de filtros
    ordem: "relevancia",
    comparar: [],             // ids para a tela 16 (Comparação)
    escolhido: null,          // id do restaurante escolhido (telas 17–19)
    feedbacks: [],            // avaliações enviadas na tela 19
    logado: false,            // passou pela tela 02 (login ou visitante)
    email: "",                // e-mail de teste digitado no login (senha NUNCA é salva)
    notificacoes: true,       // tela 20
    textoMaior: false,        // tela 20 — acessibilidade
    altoContraste: false      // tela 20 — acessibilidade
  };

  let dados;
  try { dados = Object.assign({}, padrao, JSON.parse(localStorage.getItem(CHAVE) || "{}")); }
  catch (e) { dados = Object.assign({}, padrao); }

  function salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(dados)); } catch (e) { /* segue só em memória */ }
  }

  return {
    get(campo) { return dados[campo]; },
    set(campo, valor) { dados[campo] = valor; salvar(); },

    ehFavorito(id) { return dados.favoritos.includes(Number(id)); },
    alternarFavorito(id) {
      id = Number(id);
      dados.favoritos = this.ehFavorito(id)
        ? dados.favoritos.filter(f => f !== id)
        : dados.favoritos.concat(id);
      salvar();
      return this.ehFavorito(id);
    },

    registrarBusca(texto) {
      texto = (texto || "").trim();
      if (!texto) return;
      dados.buscasRecentes = [texto].concat(dados.buscasRecentes.filter(b => b !== texto)).slice(0, 5);
      salvar();
    },

    alternarComparar(id) {
      id = Number(id);
      const lista = dados.comparar.includes(id)
        ? dados.comparar.filter(c => c !== id)
        : dados.comparar.concat(id).slice(-3);   // no máximo 3
      dados.comparar = lista; salvar();
      return lista.includes(id);
    },

    /** Apaga tudo — útil entre um participante e outro no LAB */
    limpar() { dados = Object.assign({}, padrao); salvar(); }
  };
})();
