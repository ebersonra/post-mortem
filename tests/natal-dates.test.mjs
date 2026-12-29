/**
 * Testes da janela de datas (America/Sao_Paulo) — executar com Node 18+.
 * Carrega natal-config.js e natal-boot.js com relógio fixo e document simulado.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const configSrc = readFileSync(join(root, "assets/js/natal-config.js"), "utf8");
const bootSrc = readFileSync(join(root, "assets/js/natal-boot.js"), "utf8");

function assert(cond, msg) {
  if (!cond) {
    console.error("FAIL:", msg);
    process.exit(1);
  }
}

/** Instante que corresponde a uma hora civil em SP (sem DST desde 2019). */
function instantFromSp(y, m, d, h, min, s) {
  return new Date(Date.UTC(y, m - 1, d, h + 3, min, s));
}

const before = instantFromSp(2026, 12, 23, 23, 59, 59);
const atStart = instantFromSp(2026, 12, 24, 0, 0, 0);
const mid = instantFromSp(2026, 12, 25, 12, 0, 0);
const lastDay = instantFromSp(2027, 1, 6, 23, 59, 59);
const atEnd = instantFromSp(2027, 1, 7, 0, 0, 0);
const after = instantFromSp(2027, 1, 7, 12, 0, 0);

/** Executa o boot com um instante fixo e registra o que ele aplica ao DOM. */
function boot(now, config = configSrc) {
  class FixedDate extends Date {
    constructor(...args) {
      if (args.length === 0) super(now.getTime());
      else super(...args);
    }
    static now() {
      return now.getTime();
    }
  }
  const attributes = {};
  const sandbox = {
    window: {},
    Date: FixedDate,
    Intl,
    document: {
      documentElement: {
        setAttribute(name, value) {
          attributes[name] = value;
        },
      },
    },
  };
  vm.runInNewContext(config, sandbox);
  vm.runInNewContext(bootSrc, sandbox);
  return { api: sandbox.window.__natalDateApi__, attributes };
}

const api = boot(mid).api;
if (!api) {
  console.error("FAIL: __natalDateApi__ não definida");
  process.exit(1);
}

assert(!api.isWithinNatalWindow(before), "23/12/2026 23:59 SP fora da janela");
assert(api.isWithinNatalWindow(atStart), "24/12/2026 00:00 SP dentro");
assert(api.isWithinNatalWindow(mid), "25/12/2026 meio-dia SP dentro");
assert(api.isWithinNatalWindow(lastDay), "06/01/2027 fim do dia SP dentro");
assert(!api.isWithinNatalWindow(atEnd), "07/01/2027 00:00 SP fora");
assert(!api.isWithinNatalWindow(after), "07/01/2027 meio-dia SP fora");

/** Navegador em UTC: mesmo instante absoluto */
assert(api.isWithinNatalWindow(new Date("2026-12-24T03:00:00.000Z")), "UTC equivalente ao início SP");
assert(!api.isWithinNatalWindow(new Date("2026-12-24T02:59:59.000Z")), "1s antes do início em UTC");

assert(api.shouldActivateNatal(mid), "shouldActivate com master ligado");

const masterOff = configSrc.replace("masterEnabled: true", "masterEnabled: false");
assert(!boot(mid, masterOff).api.shouldActivateNatal(mid), "master desligado");

/** Ativação automática ao carregar a página */
for (const [label, now, active] of [
  ["23/12/2026 23:59:59 SP", before, false],
  ["24/12/2026 00:00 SP", atStart, true],
  ["25/12/2026 meio-dia SP", mid, true],
  ["06/01/2027 23:59:59 SP", lastDay, true],
  ["07/01/2027 00:00 SP", atEnd, false],
  ["07/01/2027 meio-dia SP", after, false],
]) {
  const { attributes } = boot(now);
  if (active) {
    assert(attributes["data-natal"] === "active", "boot ativa data-natal em " + label);
  } else {
    assert(!("data-natal" in attributes), "boot não ativa data-natal em " + label);
  }
}
assert(!("data-natal" in boot(mid, masterOff).attributes), "boot não ativa com master desligado");

console.log("OK: natal-dates (" + new Date().toISOString() + ")");
