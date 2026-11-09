// ===== CONFIGURAÇÃO (true = ligado, false = desligado) =====
const CONFIG = {
  pularAbertura: true,        // "Pular abertura"
  pularRecap: true,           // "Pular recapitulação"
  proximoEpisodio: true,      // "Próximo episódio" nos créditos
  continuarAssistindo: true,  // "Você ainda está assistindo?" -> Continuar
};
// ===========================================================

const ALVOS = [
  { on: CONFIG.pularAbertura,       sel: '[data-uia="player-skip-intro"]' },
  { on: CONFIG.pularRecap,          sel: '[data-uia="player-skip-recap"]' },
  { on: CONFIG.pularRecap,          sel: '[data-uia="player-skip-preplay"]' },
  { on: CONFIG.proximoEpisodio,     sel: '[data-uia="next-episode-seamless-button"]' },
  { on: CONFIG.proximoEpisodio,     sel: '[data-uia="next-episode-seamless-button-draining"]' },
  { on: CONFIG.continuarAssistindo, sel: '[data-uia="interrupt-autoplay-continue"]' },
];

let ultimoClique = 0;

function visivel(el) {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.height > 0 && !el.disabled;
}

function verificar() {
  if (!location.pathname.startsWith("/watch")) return;
  if (Date.now() - ultimoClique < 1500) return; // evita cliques repetidos
  for (const alvo of ALVOS) {
    if (!alvo.on) continue;
    const el = document.querySelector(alvo.sel);
    if (el && visivel(el)) {
      el.click();
      ultimoClique = Date.now();
      console.log("[Netflix Auto Skip] clicou:", alvo.sel);
      return;
    }
  }
}

new MutationObserver(verificar).observe(document.body, { childList: true, subtree: true });
setInterval(verificar, 1000);
