/**
 * Configuração única da edição de Natal (Tech Blog Bargainly).
 * Fuso de referência: America/Sao_Paulo.
 */
(function (global) {
  global.__NATAL_SITE_CONFIG__ = {
    /** Interruptor geral: false desliga decoração mesmo na janela de datas (útil em emergência). */
    masterEnabled: true,
    /**
     * Início inclusivo: 24/12/2026 00:00 em São Paulo.
     * Fim exclusivo: 07/01/2027 00:00 em São Paulo (último instante ativo: fim de 06/01).
     */
    windowStartSp: { y: 2026, m: 12, d: 24, h: 0, min: 0, s: 0 },
    windowEndSp: { y: 2027, m: 1, d: 7, h: 0, min: 0, s: 0 },
    timeZone: "America/Sao_Paulo",
    urlForceOn: "natal",
    urlForceOnValue: "1",
    urlForceOffValue: "0",
    snowPauseStorageKey: "natal-snow-paused",
  };
})(typeof window !== "undefined" ? window : globalThis);