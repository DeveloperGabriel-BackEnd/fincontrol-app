/* FinControl — interações do protótipo: motor de limites (RF13), telas, formulários e acessibilidade */
      {
        const ICON = {
          eye: '<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
          eyeOff:
            '<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24M10.73 5.08A10.4 10.4 0 0 1 12 5c7 0 10 7 10 7a13 13 0 0 1-1.67 2.68M6.61 6.61A13.5 13.5 0 0 0 2 12s3 7 10 7a9.7 9.7 0 0 0 5.39-1.61M2 2l20 20"/>',
          bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
          shield:
            '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
          lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
          home: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M9 22V12h6v10"/>',
          chart: '<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
          pie: '<path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10Z"/>',
          plus: '<path d="M12 5v14M5 12h14"/>',
          x: '<path d="M18 6 6 18M6 6l12 12"/>',
          back: '<path d="m15 18-6-6 6-6"/>',
          gear: '<path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/>',
          minus: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>',
          inc: '<path d="M12 19V5M5 12l7-7 7 7"/>',
          transf: '<path d="m17 3 4 4-4 4M3 7h18M7 21l-4-4 4-4M21 17H3"/>',
          swap: '<path d="m7 15 5 5 5-5M7 9l5-5 5 5"/>',
          zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
          check: '<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>',
          alert:
            '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
          mercado:
            '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h2l2.7 12.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L22 7H5.1"/>',
          transporte:
            '<path d="M19 17h2v-5l-2-5H5L3 12v5h2"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M9 17h6M3 12h18"/>',
          comida:
            '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2M7 2v20M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
          saude:
            '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>',
          lazer:
            '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18M17 3v18M2 8h5M2 16h5M17 8h5M17 16h5"/>',
          compras:
            '<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18M16 10a4 4 0 0 1-8 0"/>',
          cafe: '<path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><path d="M6 2v2M10 2v2M14 2v2"/>',
          salario:
            '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
          briefcase:
            '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>',
          gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C10 3 12 8 12 8s2-5 4.5-5a2.5 2.5 0 0 1 0 5"/>',
          sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
          bank: '<path d="M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M12 3 3 8h18Z"/>',
          wallet:
            '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
          phone:
            '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
          laptop:
            '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
          tablet:
            '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
          download:
            '<path d="M12 15V3M7 10l5 5 5-5M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>',
          trash:
            '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
          logout:
            '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
          copy: '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2"/>',
          key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3L22 7l-3-3"/>',
        };
        const ic = (n) =>
          `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
        const esc = (s) =>
          String(s).replace(
            /[&<>"']/g,
            (c) =>
              ({
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
              })[c],
          );
        const $ = (id) => document.getElementById(id);

        const CAT = {
          mercado: ["Mercado", "#00E5FF"],
          comida: ["Alimentação", "#FFB800"],
          cafe: ["Café e padaria", "#FFCF4D"],
          transporte: ["Transporte", "#A98BFF"],
          saude: ["Saúde", "#FF6B93"],
          lazer: ["Lazer", "#C9B5FF"],
          compras: ["Compras", "#FF7AD9"],
        };
        const RT = {
          salario: ["Salário", "salario"],
          extra: ["Renda extra", "inc"],
          freela: ["Freela", "briefcase"],
          decimo: ["13º salário", "gift"],
          ferias: ["Férias", "sun"],
        };
        const CONTA = {
          corrente: ["Conta corrente", "bank"],
          carteira: ["Carteira (dinheiro)", "wallet"],
          reserva: ["Reserva (poupança)", "salario"],
        };
        const PAY = {
          pix: "Pix",
          debito: "Débito",
          credito: "Crédito",
          dinheiro: "Dinheiro",
        };

        /* ---------- estado do protótipo (dados fictícios, centavos inteiros) ---------- */
        const HOJE = new Date(2026, 11, 16); // data simulada
        const D = (d, m = 11, y = 2026) => new Date(y, m, d);
        let seq = 0;
        const S = {
          perfil: {
            nome: "Ana Souza",
            email: "ana.souza@exemplo.com",
            desde: "mar/2026",
            renda: 450000,
            diaPagamento: 5,
            frequencia: "mensal",
            fixas: [
              { d: "Aluguel", v: 110000 },
              { d: "Internet + celular", v: 15000 },
            ],
          },
          orc: { modelo: "50/30/20", p: [50, 30, 20] },
          contas: { corrente: 214580, carteira: 8500, reserva: 1260000 },
          cartao: { limite: 300000, usado: 84500 }, // cartão de crédito: limite total e fatura em aberto
          prefs: {
            priv: false,
            privInicio: false,
            notifOcultas: true,
            alertas: true,
            analytics: false,
            marketing: false,
            contraste: false,
            movimento: false,
            fonte: 1,
            haptico: false,
            lembrete: false,
            lembreteHora: "20:00",
            contasVencer: true,
            limiares: [80, 100],
          },
          seg: { twofa: true, bio: true, captura: true, bloqueio: 2 },
          devices: [
            {
              n: "iPhone 15 · este aparelho",
              l: "São Paulo, SP · agora",
              ic: "phone",
              cur: true,
            },
            {
              n: "Chrome no Windows",
              l: "São Paulo, SP · há 2 dias",
              ic: "laptop",
            },
            { n: "iPad Air", l: "Campinas, SP · há 9 dias", ic: "tablet" },
          ],
          atividade: [
            { t: "Login com biometria", q: "Hoje, 08:12" },
            { t: "Novo dispositivo: Chrome no Windows", q: "14 dez, 19:40" },
            { t: "Senha alterada", q: "02 dez, 10:05" },
          ],
          lanc: [],
        };
        const add = (o) => S.lanc.push({ id: ++seq, tipo: "gasto", ...o });
        add({
          dt: D(5),
          tipo: "receita",
          rt: "salario",
          desc: "Salário",
          v: 450000,
          conta: "corrente",
          rec: true,
        });
        [
          [5, "Supermercado Dia", "mercado", 28000],
          [6, "Uber", "transporte", 2350],
          [7, "iFood", "comida", 4890],
          [8, "Farmácia", "saude", 6760],
          [9, "Cinema", "lazer", 5400],
          [10, "Hortifruti", "mercado", 15600],
          [11, "Restaurante", "comida", 7000],
          [12, "Posto de combustível", "transporte", 15000],
          [13, "iFood", "comida", 5290],
          [14, "Loja de roupas", "compras", 12900],
          [15, "Padaria", "cafe", 1810],
          [15, "Uber", "transporte", 3000],
          [16, "Café da manhã", "cafe", 980],
          [16, "Metrô", "transporte", 1400],
        ].forEach(([d, desc, cat, v]) =>
          add({ dt: D(d), desc, cat, v, pay: "pix" }),
        );

        /* ---------- motor de limites (RF13, RN02, RN03, RN06) ---------- */
        const dd = (a, b) =>
          Math.round(
            (Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
              Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) /
              864e5,
          );
        function cicloDe(hoje, diaPag) {
          let ini = new Date(hoje.getFullYear(), hoje.getMonth(), diaPag);
          if (hoje < ini)
            ini = new Date(hoje.getFullYear(), hoje.getMonth() - 1, diaPag);
          const fim = new Date(
            ini.getFullYear(),
            ini.getMonth() + 1,
            diaPag - 1,
          );
          return {
            ini,
            fim,
            dias: dd(ini, fim) + 1,
            diaAtual: dd(ini, hoje) + 1,
          };
        }
        function calcularLimites(perfil, pct, lanc, hoje) {
          const c = cicloDe(hoje, perfil.diaPagamento);
          const dOf = (l) => dd(c.ini, l.dt) + 1;
          const noCiclo = lanc.filter((l) => {
            const n = dOf(l);
            return n >= 1 && n <= c.diaAtual;
          });
          const sum = (a) => a.reduce((s, l) => s + l.v, 0);
          const fixas = perfil.fixas.reduce((s, f) => s + f.v, 0);
          const poupanca = Math.round((perfil.renda * pct[2]) / 100); // RN03
          const extras = sum(
            noCiclo.filter(
              (l) => l.tipo === "receita" && l.rt !== "salario" && !l.fora,
            ),
          ); // RN06
          const paraReserva =
            sum(
              noCiclo.filter(
                (l) =>
                  l.tipo === "transf" &&
                  l.para === "reserva" &&
                  l.de !== "reserva",
              ),
            ) -
            sum(
              noCiclo.filter(
                (l) =>
                  l.tipo === "transf" &&
                  l.de === "reserva" &&
                  l.para !== "reserva",
              ),
            );
          const mensal = Math.max(
            0,
            perfil.renda + extras - fixas - poupanca - paraReserva,
          ); // Mensal = renda disponível (RN02)
          const g = noCiclo.filter((l) => l.tipo === "gasto");
          const soma = (f) => sum(g.filter(f));
          const diasRest = c.dias - c.diaAtual + 1;
          const gAntesHoje = soma((l) => dOf(l) < c.diaAtual),
            gHoje = soma((l) => dOf(l) === c.diaAtual);
          const diario = Math.max(
            0,
            Math.floor((mensal - gAntesHoje) / diasRest),
          ); // Diário = saldo restante ÷ dias restantes
          const iniSem = Math.floor((c.diaAtual - 1) / 7) * 7 + 1,
            fimSem = Math.min(iniSem + 6, c.dias);
          const diasRestSem = c.dias - iniSem + 1;
          const gAntesSem = soma((l) => dOf(l) < iniSem),
            gSem = soma((l) => dOf(l) >= iniSem);
          const semanal = Math.max(
            0,
            Math.floor(
              ((mensal - gAntesSem) * (fimSem - iniSem + 1)) / diasRestSem,
            ),
          ); // Semanal = saldo ÷ semanas restantes
          const p = (lim, gasto) => ({
            limite: lim,
            gasto,
            restante: lim - gasto,
            pct: lim > 0 ? gasto / lim : gasto > 0 ? 1 : 0,
          });
          return {
            ciclo: c,
            dOf,
            mensal,
            fixas,
            poupanca,
            extras,
            diasRest,
            iniSem,
            fimSem,
            dia: p(diario, gHoje),
            semana: p(semanal, gSem),
            mes: p(mensal, gAntesHoje + gHoje),
          };
        }
        const calc = (lanc = S.lanc, pct = S.orc.p, perfil = S.perfil) =>
          calcularLimites(perfil, pct, lanc, HOJE);
        const st = (p) =>
          p >= 1
            ? ["var(--danger)", "Estourado", "rgba(255,61,113,.18)"]
            : p >= 0.8
              ? ["var(--warning)", "Atenção", "rgba(255,184,0,.16)"]
              : ["var(--success)", "Ok", "rgba(0,255,157,.12)"];

        /* ---------- formatação, privacidade, movimento ---------- */
        const BRL = new Intl.NumberFormat("pt-BR", {
          style: "currency",
          currency: "BRL",
        });
        const brl = (c) => BRL.format(c / 100).replace(/ /g, " ");
        const fmt = (c) => (S.prefs.priv ? "R$ ••••" : brl(c));
        const money = (c, sign) =>
          `<span class="num money" data-c="${c}"${sign ? ' data-s="1"' : ""}>${sign ? (c > 0 ? "+ " : "− ") : ""}${fmt(sign ? Math.abs(c) : c)}</span>`;
        const dm = (d) =>
          d
            .toLocaleDateString("pt-BR", { day: "2-digit", month: "short" })
            .replace(".", "");
        const ymd = (d) =>
          `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
        const parseYmd = (v) => {
          const [y, m, d] = v.split("-").map(Number);
          return new Date(y, m - 1, d);
        };
        function parseBRL(s) {
          s = String(s).replace(/R\$|\s/g, "");
          if (/^\d+\.\d{1,2}$/.test(s)) s = s.replace(".", ",");
          s = s.replace(/\./g, "");
          if (!/^\d+(,\d{1,2})?$/.test(s)) return NaN;
          const [i, f = ""] = s.split(",");
          return Number(i) * 100 + Number(f.padEnd(2, "0"));
        }
        const centsOk = (c) => Number.isInteger(c) && c > 0 && c <= 1e9; // RN07
        const sysReduce = matchMedia("(prefers-reduced-motion: reduce)");
        const rm = () => sysReduce.matches || S.prefs.movimento;
        const sayVal = (c) =>
          S.prefs.priv ? "valor oculto pelo Modo Privacidade" : brl(c);

        let heroVal = 0,
          heroRaf = 0,
          heroAnim = false;
        function countUp(to) {
          const el = $("hero"),
            from = heroVal;
          heroVal = to;
          cancelAnimationFrame(heroRaf);
          if (S.prefs.priv || rm()) {
            heroAnim = false;
            el.textContent = fmt(to);
            return;
          }
          heroAnim = true;
          const t0 = performance.now(),
            dur = 1100;
          const step = (t) => {
            const k = Math.min(1, (t - t0) / dur),
              e = 1 - (1 - k) ** 3;
            el.textContent = fmt(Math.round(from + (to - from) * e));
            if (k < 1) heroRaf = requestAnimationFrame(step);
            else heroAnim = false;
          };
          heroRaf = requestAnimationFrame(step);
        }
        function refreshMoney() {
          document.querySelectorAll(".money[data-c]").forEach((m) => {
            const v = +m.dataset.c;
            m.textContent = m.dataset.s
              ? (v > 0 ? "+ " : "− ") + fmt(Math.abs(v))
              : fmt(v);
          });
          if (S.prefs.priv || !heroAnim) $("hero").textContent = fmt(heroVal);
          document
            .querySelectorAll(".money-svg")
            .forEach(
              (t) => (t.textContent = S.prefs.priv ? "••••" : t.dataset.t),
            );
          $("hero-sr").textContent =
            "Você ainda pode gastar hoje: " + sayVal(heroVal);
        }

        /* ---------- INÍCIO ---------- */
        let L;
        const donut = (pcts, cols, center) => {
          const Cd = 2 * Math.PI * 46;
          let acc = 0,
            s = `<circle cx="60" cy="60" r="46" stroke="rgba(255,255,255,.06)"/>`;
          pcts.forEach((pc, i) => {
            if (!pc) return;
            const len = (Cd * pc) / 100;
            s += `<circle cx="60" cy="60" r="46" stroke="${cols[i]}" stroke-dasharray="${Math.max(0, len - 3)} ${Cd - len + 3}" stroke-dashoffset="${-acc}" transform="rotate(-90 60 60)" style="filter:drop-shadow(0 0 4px ${cols[i]})"/>`;
            acc += len;
          });
          return s + center;
        };
        const SEGC = ["#00E5FF", "#7C4DFF", "#00FF9D"],
          SEGN = ["Essenciais", "Estilo de vida", "Poupança"];
        const initials = (n) =>
          n
            .trim()
            .split(/\s+/)
            .filter(Boolean)
            .map((w) => w[0])
            .slice(0, 2)
            .join("")
            .toUpperCase() || "?";

        function renderInicio() {
          const c = L.ciclo,
            p = S.perfil;
          $("nomeTop").textContent = p.nome;
          $("ava").textContent = initials(p.nome);
          $("badges").innerHTML =
            `<span class="badge">${ic("shield")}Dados criptografados</span>` +
            (S.seg.twofa
              ? `<span class="badge v">${ic("lock")}2FA ativo</span>`
              : `<span class="badge w">${ic("alert")}2FA desativado</span>`);
          countUp(Math.max(0, L.dia.restante));
          $("hero-of").innerHTML =
            `de ${money(L.dia.limite)} do limite de hoje<br><small style="font-size:12.5px">saldo ${money(L.mes.limite - L.mes.gasto + L.dia.gasto)} ÷ ${L.diasRest} dias restantes</small>`;
          $("ciclo").textContent = `Dia ${c.diaAtual} de ${c.dias}`;
          const prox = new Date(
            c.fim.getFullYear(),
            c.fim.getMonth(),
            c.fim.getDate() + 1,
          );
          const meio = new Date(
            c.ini.getFullYear(),
            c.ini.getMonth(),
            c.ini.getDate() + 15,
          );
          const np = p.frequencia === "quinzenal" && HOJE < meio ? meio : prox;
          $("prox").textContent = `${dm(np)} · ${dd(HOJE, np)} dias`;

          const rows = [
            ["Mês", L.mes, 84],
            ["Semana", L.semana, 64],
            ["Dia", L.dia, 44],
          ];
          let svg = "<defs>";
          rows.forEach(
            (_, i) =>
              (svg += `<filter id="gl${i}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`),
          );
          svg += "</defs>";
          rows.forEach(([n, v, r], i) => {
            const C = 2 * Math.PI * r;
            svg += `<circle class="trk" cx="100" cy="100" r="${r}"/><circle class="arc" cx="100" cy="100" r="${r}" stroke="${st(v.pct)[0]}" filter="url(#gl${i})" stroke-dasharray="${C}" stroke-dashoffset="${C}" data-o="${C * (1 - Math.min(v.pct, 1))}"/>`;
          });
          svg += `<text x="100" y="104" text-anchor="middle" class="glbl">${Math.round(L.dia.pct * 100)}%</text><text x="100" y="122" text-anchor="middle" class="gsub">hoje</text>`;
          $("gauge").innerHTML = svg;
          const arcs = $("gauge").querySelectorAll(".arc");
          if (rm())
            arcs.forEach((a) => (a.style.strokeDashoffset = a.dataset.o));
          else
            requestAnimationFrame(() =>
              requestAnimationFrame(() =>
                arcs.forEach((a) => (a.style.strokeDashoffset = a.dataset.o)),
              ),
            );
          $("gauge").setAttribute(
            "aria-label",
            "Consumo dos limites: " +
              rows
                .map(
                  ([n, v]) =>
                    `${n} ${Math.round(v.pct * 100)}%, ${st(v.pct)[1]}`,
                )
                .join("; "),
          );
          $("leg").innerHTML = rows
            .map(([n, v]) => {
              const [col, lab, bg] = st(v.pct);
              return `<div><i style="background:${col};box-shadow:0 0 8px ${col}"></i><b>${n}<em style="background:${bg};color:${col}">${lab}</em></b><span class="pc" style="color:${col}">${Math.round(v.pct * 100)}%</span><small>${v.restante >= 0 ? money(v.restante) + " restantes" : money(-v.restante) + " acima"}</small></div>`;
            })
            .join("");

          const crit =
            rows.find(([, v]) => v.pct >= 1) ||
            rows.find(([, v]) => v.pct >= 0.8);
          const ins = $("insight");
          if (crit) {
            const [n, v] = crit,
              [col, , bg] = st(v.pct);
            ins.style.cssText = `background:${bg.replace(/[\d.]+\)$/, ".08)")};border:1px solid ${col}`;
            ins.innerHTML = `<span style="color:${col}">${ic("zap")}</span><span><b>${n}</b> em <b class="num">${Math.round(v.pct * 100)}%</b> do limite. ${n === "Semana" ? `Restam ${money(Math.max(0, v.restante))} até ${dm(new Date(c.ini.getFullYear(), c.ini.getMonth(), c.ini.getDate() + L.fimSem - 1))}.` : n === "Dia" ? "Amanhã o limite diário é recalculado." : "Segure os gastos variáveis até o próximo pagamento."}</span>`;
          } else {
            ins.style.cssText =
              "background:rgba(0,255,157,.07);border:1px solid rgba(0,255,157,.3)";
            ins.innerHTML = `<span style="color:var(--success)">${ic("zap")}</span><span>Tudo dentro do plano neste ciclo.</span>`;
          }

          const pc = S.orc.p,
            R = p.renda;
          $("d-mod").textContent = "Modelo " + S.orc.modelo;
          $("donut").innerHTML = donut(
            pc,
            SEGC,
            `<text x="60" y="58" text-anchor="middle" style="font:600 11px var(--sans);fill:var(--muted)">Renda</text><text x="60" y="75" text-anchor="middle" class="money-svg" data-t="${(R / 100000).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} mil" style="font:700 13px var(--mono);fill:var(--text)"></text>`,
          );
          const descs = [
            "Fixas, mercado, transporte",
            "Lazer, restaurantes",
            "Fora do limite diário (RN03)",
          ];
          $("dleg").innerHTML = pc
            .map(
              (v, i) =>
                `<div class="drow"><i style="background:${SEGC[i]}"></i><b>${SEGN[i]} ${v}%</b><small>${descs[i]}</small>${money(Math.round((R * v) / 100))}</div>`,
            )
            .join("");

          const last = [...S.lanc]
            .sort((a, b) => b.dt - a.dt || b.id - a.id)
            .slice(0, 6);
          $("t-n").textContent = `${S.lanc.length} no ciclo`;
          $("txs").innerHTML = last.map((l) => txRow(l)).join("");
          if (!$("v-inicio").hidden) drawLine();
        }
        function txRow(l) {
          const q = dd(l.dt, HOJE),
            quando = q === 0 ? "Hoje" : q === 1 ? "Ontem" : dm(l.dt);
          let icn, col, sub, val, title;
          if (l.tipo === "gasto") {
            [sub, col] = CAT[l.cat];
            icn = l.cat;
            val = money(-l.v, 1);
            sub += " · " + PAY[l.pay];
            title = l.desc || CAT[l.cat][0];
          } else if (l.tipo === "receita") {
            icn = RT[l.rt][1];
            col = "#00FF9D";
            sub = RT[l.rt][0] + (l.fora ? " · fora do orçamento" : "");
            val = money(l.v, 1).replace(
              'class="num money"',
              'class="num money pos"',
            );
            title = l.desc || RT[l.rt][0];
          } else {
            icn = "transf";
            col = "#00E5FF";
            sub = `${CONTA[l.de][0].split(" (")[0]} → ${CONTA[l.para][0].split(" (")[0]}`;
            val = money(l.v);
            title = l.desc || "Transferência";
          }
          return `<div class="tx" role="listitem"><span class="ic" style="background:${col}1f;color:${col}">${ic(icn)}</span><div><b>${esc(title)}</b><small>${esc(sub)} · ${quando}</small></div>${val}</div>`;
        }
        function drawLine() {
          const s = $("line"),
            W = s.clientWidth,
            H = s.clientHeight;
          if (!W) return;
          const c = L.ciclo,
            days = [];
          for (let k = 6; k >= 0; k--) {
            const dt = new Date(
              HOJE.getFullYear(),
              HOJE.getMonth(),
              HOJE.getDate() - k,
            );
            days.push({
              dt,
              v: S.lanc
                .filter((l) => l.tipo === "gasto" && dd(l.dt, dt) === 0)
                .reduce((a, l) => a + l.v, 0),
            });
          }
          const max = Math.max(...days.map((x) => x.v), L.dia.limite, 1) * 1.15,
            pl = 8,
            pr = 8,
            pt = 14,
            pb = 24;
          const x = (i) => pl + (i * (W - pl - pr)) / 6,
            y = (v) => pt + (H - pt - pb) * (1 - v / max);
          const pts = days.map((p, i) => [x(i), y(p.v)]);
          let path = "M" + pts[0];
          for (let i = 1; i < pts.length; i++) {
            const [x0, y0] = pts[i - 1],
              [x1, y1] = pts[i],
              m = (x1 - x0) / 2;
            path += ` C${x0 + m},${y0} ${x1 - m},${y1} ${x1},${y1}`;
          }
          const ly = y(L.dia.limite);
          let g = `<defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#00E5FF" stop-opacity=".35"/><stop offset="1" stop-color="#7C4DFF" stop-opacity="0"/></linearGradient>
    <linearGradient id="ln" x1="0" x2="1"><stop offset="0" stop-color="#7C4DFF"/><stop offset="1" stop-color="#00E5FF"/></linearGradient>
    <filter id="glw" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
          for (let k = 0; k < 4; k++) {
            const yy = pt + (k * (H - pt - pb)) / 3;
            g += `<line x1="0" x2="${W}" y1="${yy}" y2="${yy}" stroke="rgba(255,255,255,.05)"/>`;
          }
          g += `<line x1="0" x2="${W}" y1="${ly}" y2="${ly}" stroke="#FFB800" stroke-dasharray="4 5" stroke-opacity=".75"/>`;
          g += `<path d="${path} L${x(6)},${H - pb} L${x(0)},${H - pb} Z" fill="url(#ar)"/><path d="${path}" fill="none" stroke="url(#ln)" stroke-width="2.6" filter="url(#glw)" stroke-linecap="round"/>`;
          days.forEach((p, i) => {
            const lab =
              i === 6
                ? "Hoje"
                : p.dt
                    .toLocaleDateString("pt-BR", { weekday: "short" })
                    .replace(".", "");
            g += `<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="${i === 6 ? 5 : 3.5}" fill="${i === 6 ? "#00E5FF" : "#121829"}" stroke="#00E5FF" stroke-width="2"/><text x="${pts[i][0]}" y="${H - 4}" text-anchor="middle" style="font:500 11px var(--sans);fill:${i === 6 ? "#00E5FF" : "#9BA3B7"}">${lab}</text>`;
          });
          s.innerHTML = g;
          $("l-sum").innerHTML = money(days.reduce((a, p) => a + p.v, 0));
          $("l-lim").innerHTML = money(L.dia.limite);
          $("l-table").innerHTML =
            `<caption>Gastos por dia, últimos 7 dias</caption><tr><th scope="col">Dia</th><th scope="col">Gasto</th></tr>` +
            days
              .map((p) => `<tr><td>${dm(p.dt)}</td><td>${money(p.v)}</td></tr>`)
              .join("");
          const tip = $("tip");
          s.onpointermove = (e) => {
            const r = s.getBoundingClientRect(),
              i = Math.max(
                0,
                Math.min(
                  6,
                  Math.round(
                    (((e.clientX - r.left) / r.width) * W - pl) /
                      ((W - pl - pr) / 6),
                  ),
                ),
              );
            tip.innerHTML = `${dm(days[i].dt)}<b>${fmt(days[i].v)}</b>`;
            tip.style.left = pts[i][0] + "px";
            tip.style.top = pts[i][1] + "px";
            tip.style.opacity = 1;
          };
          s.onpointerleave = () => (tip.style.opacity = 0);
        }

        /* ---------- RELATÓRIOS ---------- */
        let relP = "7";
        function relRange() {
          const c = L.ciclo;
          return relP === "7"
            ? [
                new Date(
                  HOJE.getFullYear(),
                  HOJE.getMonth(),
                  HOJE.getDate() - 6,
                ),
                HOJE,
              ]
            : [c.ini, HOJE];
        }
        function renderRel() {
          const [a, b] = relRange(),
            inR = (l) => dd(a, l.dt) >= 0 && dd(l.dt, b) >= 0,
            ls = S.lanc.filter(inR);
          const gs = ls.filter((l) => l.tipo === "gasto"),
            tg = gs.reduce((s, l) => s + l.v, 0),
            tr = ls
              .filter((l) => l.tipo === "receita")
              .reduce((s, l) => s + l.v, 0);
          $("relKpi").innerHTML =
            `<div class="kpi"><small>Receitas</small>${money(tr).replace('money"', 'money pos"')}</div><div class="kpi"><small>Gastos</small>${money(tg)}</div><div class="kpi"><small>Saldo</small>${money(tr - tg)}</div>`;
          const by = {};
          gs.forEach((l) => (by[l.cat] = (by[l.cat] || 0) + l.v));
          const ent = Object.entries(by).sort((x, y) => y[1] - x[1]),
            mx = ent[0] ? ent[0][1] : 1;
          $("relCat").innerHTML = ent.length
            ? ent
                .map(
                  ([k, v]) =>
                    `<div class="bar"><span>${CAT[k][0]} <span style="color:var(--muted)">· ${Math.round((v / tg) * 100)}%</span></span>${money(v)}<span class="tr"><i style="width:${(v / mx) * 100}%;background:${CAT[k][1]}"></i></span></div>`,
                )
                .join("")
            : '<p class="note">Nenhum gasto no período.</p>';
          const c = L.ciclo,
            weeks = Math.ceil(c.dias / 7),
            planDia = L.mensal / c.dias;
          let rows = "",
            mxw = 1;
          const W = [];
          for (let w = 0; w < weeks; w++) {
            const i0 = w * 7 + 1,
              i1 = Math.min(i0 + 6, c.dias);
            if (i0 > c.diaAtual) break;
            const plan = Math.round(planDia * (i1 - i0 + 1)),
              real = S.lanc
                .filter(
                  (l) => l.tipo === "gasto" && L.dOf(l) >= i0 && L.dOf(l) <= i1,
                )
                .reduce((s, l) => s + l.v, 0);
            W.push([w + 1, plan, real]);
            mxw = Math.max(mxw, plan, real);
          }
          $("relWk").innerHTML =
            W.map(
              ([n, pl, re]) =>
                `<div class="wk"><span>Semana ${n}</span><div class="b2" role="img" aria-label="Semana ${n}: planejado ${sayVal(pl)}, realizado ${sayVal(re)}"><i style="width:${(pl / mxw) * 100}%;background:#5C6680"></i><i style="width:${(re / mxw) * 100}%;background:${re > pl ? "var(--warning)" : "var(--primary)"}"></i></div></div>`,
            ).join("") +
            `<p class="note" style="text-align:left">A semana em andamento compara o planejado da semana inteira com o realizado até hoje.</p>`;
        }

        /* ---------- ORÇAMENTO ---------- */
        const PRESETS = {
          "50/30/20": [50, 30, 20],
          "70/20/10": [70, 20, 10],
          "60/30/10": [60, 30, 10],
          Personalizado: null,
        };
        let draft = { modelo: "50/30/20", p: [50, 30, 20] };
        function loadOrc() {
          draft = { modelo: S.orc.modelo, p: [...S.orc.p] };
          buildOrc();
        }
        function buildOrc() {
          $("presets").innerHTML = Object.keys(PRESETS)
            .map(
              (k) =>
                `<button class="chip" role="radio" aria-checked="${draft.modelo === k}" data-m="${k}">${k}</button>`,
            )
            .join("");
          $("sliders").innerHTML = draft.p
            .map(
              (v, i) =>
                `<div class="fld" style="margin-bottom:4px"><label for="sl${i}" style="display:flex;justify-content:space-between"><span><i style="display:inline-block;width:9px;height:9px;border-radius:3px;background:${SEGC[i]};margin-right:6px"></i>${SEGN[i]}</span><b class="num" id="slv${i}" style="color:var(--text)">${v}%</b></label><input type="range" class="slider" id="sl${i}" min="0" max="100" step="5" value="${v}" data-i="${i}" aria-valuetext="${v}%"></div>`,
            )
            .join("");
          updOrc();
        }
        function updOrc() {
          const t = draft.p.reduce((a, b) => a + b, 0),
            ok = t === 100;
          draft.p.forEach((v, i) => {
            $("slv" + i).textContent = v + "%";
            $("sl" + i).setAttribute("aria-valuetext", v + "%");
          });
          $("donut2").innerHTML = donut(
            draft.p,
            SEGC,
            `<text x="60" y="66" text-anchor="middle" style="font:700 16px var(--mono);fill:${ok ? "var(--text)" : "#FF9BB5"}">${t}%</text>`,
          );
          const s = $("sum");
          s.textContent = ok
            ? "Soma: 100% ✓"
            : `Soma: ${t}% — precisa fechar em 100% (RN01)`;
          s.style.cssText = ok
            ? "background:rgba(0,255,157,.08);color:var(--success)"
            : "background:rgba(255,61,113,.1);color:#FF9BB5";
          $("orcApply").disabled = !ok;
          if (ok) {
            const Lx = calc(S.lanc, draft.p),
              pou = Math.round((S.perfil.renda * draft.p[2]) / 100);
            $("orcPrev").innerHTML =
              `Com esse modelo: poupança de ${money(pou)}/mês, limite mensal variável de <b>${money(Lx.mensal)}</b> e limite de hoje de <b>${money(Lx.dia.limite)}</b>.`;
          } else
            $("orcPrev").textContent =
              "Ajuste as porcentagens para ver o impacto nos limites.";
        }
        function renderOrcFix() {
          const f = S.perfil.fixas;
          $("orcFix").innerHTML =
            f
              .map(
                (x) =>
                  `<div class="bar"><span>${esc(x.d)}</span>${money(x.v)}</div>`,
              )
              .join("") +
            `<div class="bar" style="border-top:1px solid var(--glass-line);font-weight:600"><span>Total</span>${money(L.fixas)}</div>`;
        }

        /* ---------- SEGURANÇA ---------- */
        const getK = (k) => {
            const [a, b] = k.split(".");
            return S[a][b];
          },
          setK = (k, v) => {
            const [a, b] = k.split(".");
            S[a][b] = v;
          };
        function renderSeg() {
          const checks = [
            ["Criptografia AES-256 nos seus valores", true],
            ["Conexão TLS 1.3 com certificate pinning", true],
            ["Autenticação em dois fatores", S.seg.twofa],
            ["Desbloqueio biométrico", S.seg.bio],
            ["Bloqueio automático ≤ 2 min", S.seg.bloqueio <= 2],
            ["Bloqueio de capturas de tela", S.seg.captura],
          ];
          const n = checks.filter((c) => c[1]).length;
          $("segScore").textContent =
            n === checks.length
              ? "Proteção máxima"
              : n >= 4
                ? "Proteção boa"
                : "Proteção fraca";
          $("segChecks").innerHTML = checks
            .map(
              ([t, ok]) =>
                `<div class="chk"><span style="color:${ok ? "var(--success)" : "var(--warning)"}">${ic(ok ? "check" : "alert")}</span><span>${t}<span class="sr">: ${ok ? "ativo" : "desativado"}</span></span></div>`,
            )
            .join("");
          $("lockSel").value = String(S.seg.bloqueio);
          $("devs").innerHTML = S.devices
            .map(
              (d, i) =>
                `<div class="dev"><span class="ic">${ic(d.ic)}</span><div><b>${esc(d.n)}</b><small>${esc(d.l)}</small></div>${d.cur ? '<span class="pill">Atual</span>' : `<button data-dev="${i}" aria-label="Encerrar sessão em ${esc(d.n)}">Encerrar</button>`}</div>`,
            )
            .join("");
          $("acts").innerHTML = S.atividade
            .slice(0, 6)
            .map(
              (a) =>
                `<div class="set" role="listitem"><div class="t"><b>${esc(a.t)}</b><small>${esc(a.q)}</small></div></div>`,
            )
            .join("");
        }
        const logAct = (t) => S.atividade.unshift({ t, q: "Agora" });
        function syncSwitches() {
          document
            .querySelectorAll(".sw[data-k]")
            .forEach((b) =>
              b.setAttribute("aria-checked", !!getK(b.dataset.k)),
            );
        }

        /* ---------- CONFIGURAÇÕES (salvas neste aparelho) ---------- */
        const CFG_KEY = "fincontrol.config.v1";
        const CFG_CAMPOS = [
          "privInicio", "notifOcultas", "alertas", "contraste", "movimento",
          "fonte", "haptico", "lembrete", "lembreteHora", "contasVencer", "limiares",
        ];
        const CFG_PADRAO = JSON.parse(
          JSON.stringify(Object.fromEntries(CFG_CAMPOS.map((k) => [k, S.prefs[k]]))),
        );
        const cfgValido = (k, v) =>
          k === "fonte"
            ? [1, 1.12, 1.25].includes(v)
            : k === "lembreteHora"
              ? /^([01]\d|2[0-3]):00$/.test(v)
              : k === "limiares"
                ? Array.isArray(v) && v.length > 0 && v.every((n) => [50, 80, 100].includes(n))
                : typeof v === "boolean";
        function carregarCfg() {
          try {
            const salvo = JSON.parse(localStorage.getItem(CFG_KEY) || "{}");
            CFG_CAMPOS.forEach((k) => {
              if (k in salvo && cfgValido(k, salvo[k])) S.prefs[k] = salvo[k];
            });
          } catch {} // armazenamento indisponível ou dado corrompido: usa o padrão
        }
        function salvarCfg() {
          try {
            localStorage.setItem(
              CFG_KEY,
              JSON.stringify(Object.fromEntries(CFG_CAMPOS.map((k) => [k, S.prefs[k]]))),
            );
          } catch {}
        }
        const vibrar = (ms = 15) =>
          S.prefs.haptico && navigator.vibrate && navigator.vibrate(ms);
        const PERIODO = { dia: "diário", semana: "semanal", mes: "mensal" };
        // Alerta quando um gasto faz o uso passar de um dos percentuais escolhidos (RF22).
        function alertaLimite(antes, depois) {
          if (!S.prefs.alertas) return null;
          let pior = null;
          ["dia", "semana", "mes"].forEach((k) =>
            S.prefs.limiares.forEach((t) => {
              if (antes[k].pct < t / 100 && depois[k].pct >= t / 100 && (!pior || t > pior.t))
                pior = { k, t };
            }),
          );
          if (!pior) return null;
          return pior.t >= 100
            ? `Alerta: limite ${PERIODO[pior.k]} atingido`
            : `Alerta: você usou ${pior.t}% do limite ${PERIODO[pior.k]}`;
        }
        function fillCfg() {
          setRadio($("fsSeg"), String(S.prefs.fonte));
          $("limSeg")
            .querySelectorAll("button")
            .forEach((b) => {
              b.setAttribute("aria-pressed", S.prefs.limiares.includes(+b.dataset.p));
              b.disabled = !S.prefs.alertas;
            });
          $("limBox").classList.toggle("cfgOff", !S.prefs.alertas);
          $("horaSel").innerHTML = Array.from({ length: 17 }, (_, i) => {
            const h = String(i + 7).padStart(2, "0") + ":00";
            return `<option${h === S.prefs.lembreteHora ? " selected" : ""}>${h}</option>`;
          }).join("");
          $("horaSel").disabled = !S.prefs.lembrete;
          $("horaBox").classList.toggle("cfgOff", !S.prefs.lembrete);
          // prévia de como a notificação aparece na tela bloqueada (RF25)
          const pct = Math.round((L?.semana.pct || 0) * 100);
          $("npvTxt").textContent = !S.prefs.alertas
            ? "Alertas de limite desligados: nenhuma notificação de limite."
            : S.prefs.notifOcultas
              ? `Você usou ${pct}% do limite semanal. Abra o app para ver os valores.`
              : `Você usou ${pct}% do limite semanal: restam ${S.prefs.priv ? "R$ ••••" : brl(L.semana.restante)}.`;
        }

        /* ---------- PERFIL ---------- */
        function fillPerfil() {
          const p = S.perfil;
          $("ava2").textContent = initials(p.nome);
          $("pNome").textContent = p.nome;
          $("pMail").textContent = p.email;
          $("pSince").textContent = "Cliente desde " + p.desde;
          $("fNome").value = p.nome;
          $("fMail").value = p.email;
          $("fRenda").value = brl(p.renda).replace("R$ ", "");
          $("fDia").innerHTML = Array.from(
            { length: 28 },
            (_, i) =>
              `<option value="${i + 1}"${i + 1 === p.diaPagamento ? " selected" : ""}>Dia ${i + 1}</option>`,
          ).join("");
          setRadio($("fFreq"), p.frequencia);
          $("fFix").innerHTML = "";
          p.fixas.forEach((f) => addFixRow(f.d, brl(f.v).replace("R$ ", "")));
          ["eNome", "eRenda", "eFix"].forEach((id) => ($(id).textContent = ""));
        }
        function addFixRow(d = "", v = "") {
          const n = $("fFix").children.length + 1,
            row = document.createElement("div");
          row.className = "fx";
          row.innerHTML = `<input class="inp" maxlength="40" aria-label="Descrição da despesa fixa ${n}" placeholder="Ex.: Academia"><input class="inp num" inputmode="decimal" aria-label="Valor da despesa fixa ${n}" placeholder="0,00"><button type="button" aria-label="Remover despesa fixa ${n}">${ic("trash")}</button>`;
          row.children[0].value = d;
          row.children[1].value = v;
          row.children[2].onclick = () => {
            row.remove();
            $("fFix").querySelector("input")?.focus();
          };
          $("fFix").appendChild(row);
          return row;
        }
        function setRadio(g, v) {
          g.querySelectorAll("[role=radio]").forEach((b) => {
            const on =
              (b.dataset.v ?? b.dataset.p ?? b.dataset.k ?? b.dataset.m) === v;
            b.setAttribute("aria-checked", on);
            b.tabIndex = on ? 0 : -1;
          });
        }
        function applyA11y() {
          const ph = $("phone");
          ph.classList.toggle("hc", S.prefs.contraste);
          ph.classList.toggle("rm", S.prefs.movimento);
          ph.classList.toggle("lg", S.prefs.fonte > 1);
          ph.style.setProperty("--z", S.prefs.fonte);
        }

        /* ---------- render geral ---------- */
        function render() {
          L = calc();
          renderInicio();
          renderRel();
          renderOrcFix();
          renderSeg();
          syncSwitches();
          refreshMoney();
        }

        /* ---------- navegação ---------- */
        const VIEWS = [
          "inicio",
          "relatorios",
          "orcamento",
          "seguranca",
          "perfil",
          "config",
        ];
        let viewAtual = "inicio",
          voltarPara = "inicio";
        function show(v, focus = true) {
          if (v === "config" && viewAtual !== "config") voltarPara = viewAtual;
          viewAtual = v;
          VIEWS.forEach((x) => ($("v-" + x).hidden = x !== v));
          document
            .querySelectorAll(".tab")
            .forEach((t) =>
              t.dataset.v === v
                ? t.setAttribute("aria-current", "page")
                : t.removeAttribute("aria-current"),
            );
          $("main").scrollTop = 0;
          if (v === "inicio") {
            drawLine();
            refreshMoney();
          }
          if (v === "orcamento") loadOrc();
          if (v === "perfil") fillPerfil();
          if (v === "config") fillCfg();
          if (focus)
            $("v-" + v)
              .querySelector("h1")
              .focus({ preventScroll: true });
          document.title =
            {
              inicio: "Início",
              relatorios: "Relatórios",
              orcamento: "Orçamento",
              seguranca: "Segurança",
              perfil: "Meu perfil",
              config: "Configurações",
            }[v] + " · FinControl";
        }
        $("tabs").innerHTML = [
          ["inicio", "home", "Início"],
          ["relatorios", "chart", "Relatórios"],
          null,
          ["orcamento", "pie", "Orçamento"],
          ["seguranca", "shield", "Segurança"],
        ]
          .map((t) =>
            t
              ? `<button class="tab" data-v="${t[0]}">${ic(t[1])}${t[2]}</button>`
              : `<button class="fab" id="fab" aria-label="Novo lançamento" aria-haspopup="menu" aria-expanded="false" aria-controls="radial">${ic("plus")}</button>`,
          )
          .join("");
        document
          .querySelectorAll(".tab")
          .forEach((t) => (t.onclick = () => show(t.dataset.v)));
        $("ava").onclick = () => show("perfil");
        $("back").onclick = () => show("inicio");
        $("bell").onclick = () => show("seguranca");
        $("gear").onclick = () => show("config");
        $("goCfgPerf").onclick = () => show("config");
        $("goCfgSeg").onclick = () => {
          show("config", false);
          $("sn-t").scrollIntoView({ block: "start" });
          $("sn-t").setAttribute("tabindex", "-1");
          $("sn-t").focus({ preventScroll: true });
        };
        $("backCfg").onclick = () => show(voltarPara);
        $("goFix").onclick = () => {
          show("perfil");
          setTimeout(() => $("fFix").querySelector("input")?.focus(), 50);
        };

        /* ícones estáticos */
        $("bell").innerHTML = ic("bell");
        $("back").innerHTML = ic("back");
        $("backCfg").innerHTML = ic("back");
        $("gear").innerHTML = ic("gear");
        $("gIc1").innerHTML = ic("gear");
        $("gIc2").innerHTML = ic("bell");
        $("tSwap").innerHTML = ic("swap");
        $("ra1").innerHTML = ic("minus");
        $("ra2").innerHTML = ic("inc");
        $("ra3").innerHTML = ic("transf");
        $("csvIc").innerHTML = ic("copy");
        $("expIc").innerHTML = ic("download");
        $("delIc").innerHTML = ic("trash");
        $("outIc").innerHTML = ic("logout");
        document.querySelectorAll(".x").forEach((b) => {
          b.innerHTML = ic("x");
          b.onclick = closeDialog;
        });
        const h = new Date().getHours();
        $("greet").textContent =
          (h < 12 ? "Bom dia" : h < 18 ? "Boa tarde" : "Boa noite") + ",";

        /* ---------- Modo Privacidade ---------- */
        const eye = $("eye");
        const setEye = () => {
          eye.innerHTML = ic(S.prefs.priv ? "eyeOff" : "eye");
          eye.setAttribute("aria-pressed", S.prefs.priv);
          eye.setAttribute("aria-label", "Modo Privacidade (ocultar valores)");
        };
        eye.onclick = () => {
          S.prefs.priv = !S.prefs.priv;
          cancelAnimationFrame(heroRaf);
          heroAnim = false;
          setEye();
          refreshMoney();
          toast(
            S.prefs.priv
              ? "Modo Privacidade ativado: valores ocultos"
              : "Valores visíveis",
          );
        };

        /* ---------- diálogos acessíveis ---------- */
        const fab = $("fab"),
          radial = $("radial"),
          scrim = $("scrim");
        let openDlg = null,
          lastFocus = null;
        const FOC =
          'button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';
        function setInert(v) {
          $("main").inert = v;
          $("tabs").inert = v;
        }
        function menu(o) {
          radial.classList.toggle("open", o);
          radial.inert = !o;
          scrim.classList.toggle("on", o);
          fab.setAttribute("aria-expanded", o);
          $("main").inert = o;
          document.querySelectorAll(".tab").forEach((t) => (t.inert = o));
          if (o)
            setTimeout(
              () => radial.querySelector(".ract").focus(),
              rm() ? 0 : 120,
            );
        }
        fab.onclick = () => {
          if (openDlg) {
            closeDialog();
            return;
          }
          const o = fab.getAttribute("aria-expanded") !== "true";
          menu(o);
          if (!o) fab.focus();
        };
        radial.addEventListener("keydown", (e) => {
          const it = [...radial.querySelectorAll(".ract")],
            i = it.indexOf(document.activeElement);
          if (["ArrowRight", "ArrowDown"].includes(e.key)) {
            e.preventDefault();
            it[(i + 1) % 3].focus();
          }
          if (["ArrowLeft", "ArrowUp"].includes(e.key)) {
            e.preventDefault();
            it[(i + 2) % 3].focus();
          }
          if (e.key === "Tab") {
            e.preventDefault();
            menu(false);
            fab.focus();
          }
        });
        function openDialog(el, opener) {
          if (radial.classList.contains("open")) menu(false);
          lastFocus = opener || document.activeElement;
          openDlg = el;
          el.hidden = false;
          requestAnimationFrame(() =>
            requestAnimationFrame(() => openDlg === el && el.classList.add("on")),
          );
          scrim.classList.add("on");
          setInert(true);
          radial.inert = true;
          setTimeout(
            () =>
              (
                el.querySelector("[data-autofocus]") || el.querySelector(FOC)
              )?.focus(),
            rm() ? 0 : 300,
          );
        }
        function closeDialog() {
          if (!openDlg) return;
          const el = openDlg;
          openDlg = null;
          el.classList.remove("on");
          setTimeout(
            () => {
              if (!el.classList.contains("on")) el.hidden = true;
            },
            rm() ? 0 : 300,
          );
          scrim.classList.remove("on");
          setInert(false);
          (lastFocus && document.contains(lastFocus) ? lastFocus : fab).focus();
        }
        scrim.onclick = () => {
          if (openDlg) closeDialog();
          else {
            menu(false);
            fab.focus();
          }
        };
        document.addEventListener("keydown", (e) => {
          if (e.key === "Escape") {
            if (openDlg) closeDialog();
            else if (radial.classList.contains("open")) {
              menu(false);
              fab.focus();
            }
          }
          if (e.key === "Tab" && openDlg) {
            const f = [...openDlg.querySelectorAll(FOC)].filter(
              (x) => x.offsetParent !== null,
            );
            if (!f.length) return;
            const a = f[0],
              z = f[f.length - 1];
            if (e.shiftKey && document.activeElement === a) {
              e.preventDefault();
              z.focus();
            } else if (!e.shiftKey && document.activeElement === z) {
              e.preventDefault();
              a.focus();
            }
          }
        });
        /* radiogroups: setas do teclado + clique */
        document.addEventListener("keydown", (e) => {
          const r = e.target.closest?.("[role=radio]");
          if (!r) return;
          const g = r.closest("[role=radiogroup]"),
            it = [...g.querySelectorAll("[role=radio]")],
            i = it.indexOf(r);
          let j = -1;
          if (["ArrowRight", "ArrowDown"].includes(e.key))
            j = (i + 1) % it.length;
          if (["ArrowLeft", "ArrowUp"].includes(e.key))
            j = (i - 1 + it.length) % it.length;
          if (j >= 0) {
            e.preventDefault();
            it[j].click();
            it[j].focus();
          }
        });
        function radioGroup(g, cb) {
          g.addEventListener("click", (e) => {
            const b = e.target.closest("[role=radio]");
            if (!b) return;
            g.querySelectorAll("[role=radio]").forEach((x) => {
              x.setAttribute("aria-checked", x === b);
              x.tabIndex = x === b ? 0 : -1;
            });
            cb && cb(b);
          });
        }
        const radioVal = (g, attr) =>
          g.querySelector("[aria-checked=true]")?.dataset[attr];

        /* confirmação / reautenticação */
        let mCb = null,
          mCheck = null;
        function ask(
          { title, text, ok = "Confirmar", danger = false, input = null },
          cb,
        ) {
          $("m-t").textContent = title;
          $("m-d").textContent = text;
          $("m-ok").textContent = ok;
          $("m-ok").className = "save" + (danger ? " danger" : "");
          $("m-f").hidden = !input;
          $("m-err").textContent = "";
          const mi = $("m-in");
          mi.value = "";
          mi.removeAttribute("aria-invalid");
          if (input) {
            $("m-l").textContent = input.label;
            mi.inputMode = input.mode || "text";
            mi.maxLength = input.max || 40;
            mi.type = input.type || "text";
            mi.dataset.autofocus = "";
          } else delete mi.dataset.autofocus;
          mCheck = input ? input.check : null;
          mCb = cb;
          openDialog($("modal"));
          if (!input) setTimeout(() => $("m-no").focus(), rm() ? 0 : 300);
        }
        $("m-no").onclick = closeDialog;
        $("m-ok").onclick = () => {
          if (mCheck) {
            const err = mCheck($("m-in").value);
            if (err) {
              $("m-err").textContent = err;
              $("m-in").setAttribute("aria-invalid", "true");
              $("m-in").focus();
              return;
            }
          }
          closeDialog();
          mCb && mCb();
        };
        const reauth = (why, cb) =>
          ask(
            {
              title: "Confirme que é você",
              text: why + " Exige reautenticação (SEG10).",
              ok: "Confirmar",
              input: {
                label: "PIN de 6 dígitos (demonstração: qualquer sequência)",
                mode: "numeric",
                max: 6,
                type: "password",
                check: (v) => (/^\d{6}$/.test(v) ? null : "Digite 6 números."),
              },
            },
            cb,
          );

        let tt;
        function toast(m) {
          const t = $("toast");
          t.textContent = m;
          t.classList.add("on");
          clearTimeout(tt);
          tt = setTimeout(() => t.classList.remove("on"), 2600);
        }

        /* ---------- lançamentos: Gasto ---------- */
        $("gCat").insertAdjacentHTML(
          "beforeend",
          Object.entries(CAT)
            .map(
              ([k, [n, col]], i) =>
                `<button type="button" class="chip" role="radio" data-k="${k}" aria-checked="${k === "comida"}" tabindex="${k === "comida" ? 0 : -1}"><span style="color:${col}">${ic(k)}</span>${n}</button>`,
            )
            .join(""),
        );
        $("gPay").insertAdjacentHTML(
          "beforeend",
          Object.entries(PAY)
            .map(
              ([k, n]) =>
                `<button type="button" class="chip" role="radio" data-k="${k}" aria-checked="${k === "pix"}" tabindex="${k === "pix" ? 0 : -1}">${n}</button>`,
            )
            .join(""),
        );
        radioGroup($("gCat"));
        radioGroup($("gPay"), () => prevG());
        function fieldErr(inp, errEl, msg) {
          errEl.textContent = msg || "";
          inp.closest(".amt")?.setAttribute("data-invalid", !!msg);
          inp.setAttribute("aria-invalid", !!msg);
          if (msg) inp.focus();
        }
        /* De onde sai o dinheiro de um gasto, conforme a forma de pagamento (RF20).
           Pix e débito → conta corrente · Dinheiro → carteira · Crédito → limite do cartão. */
        function origemPagamento(pay) {
          if (pay === "credito")
            return {
              nome: "limite do cartão de crédito",
              disponivel: S.cartao.limite - S.cartao.usado,
              debitar: (c) => (S.cartao.usado += c),
            };
          const conta = pay === "dinheiro" ? "carteira" : "corrente";
          return {
            nome: pay === "dinheiro" ? "carteira" : "conta corrente",
            disponivel: S.contas[conta],
            debitar: (c) => (S.contas[conta] -= c),
          };
        }
        /* Saldo insuficiente → mensagem de erro; saldo suficiente → null. */
        function checarSaldo(pay, c) {
          const o = origemPagamento(pay);
          return c > o.disponivel
            ? `Saldo insuficiente: ${o.nome} tem ${fmt(Math.max(0, o.disponivel))} disponível. Escolha outra forma de pagamento.`
            : null;
        }
        function prevG() {
          const c = parseBRL($("gV").value),
            pv = $("gPrev");
          if (!centsOk(c)) {
            pv.innerHTML = `Disponível hoje: <b>${money(Math.max(0, L.dia.restante))}</b>`;
            return;
          }
          const Lx = calc([...S.lanc, { tipo: "gasto", dt: HOJE, v: c }]),
            r = Lx.dia.restante;
          pv.innerHTML =
            r >= 0
              ? `Depois deste gasto, você ainda pode gastar <b>${money(r)}</b> hoje.`
              : `Este gasto passa o limite de hoje em <b>${money(-r)}</b>. O excedente reduz os próximos dias (RN04).`;
          const pay = radioVal($("gPay"), "k"),
            o = origemPagamento(pay);
          pv.innerHTML +=
            c > o.disponivel
              ? `<br><span style="color:#FF9BB5">Saldo insuficiente: ${o.nome} tem ${money(Math.max(0, o.disponivel))}.</span>`
              : `<br>Sai de: ${o.nome} (${money(o.disponivel)} disponível).`;
        }
        $("gV").oninput = prevG;
        $("sh-gasto").onsubmit = (e) => {
          e.preventDefault();
          const c = parseBRL($("gV").value);
          if (!centsOk(c))
            return fieldErr(
              $("gV"),
              $("gErr"),
              "Informe um valor entre R$ 0,01 e R$ 10.000.000,00 (RN07).",
            );
          const pay = radioVal($("gPay"), "k"),
            semSaldo = checarSaldo(pay, c);
          if (semSaldo) return fieldErr($("gV"), $("gErr"), semSaldo);
          fieldErr($("gV"), $("gErr"));
          origemPagamento(pay).debitar(c);
          const antes = L;
          add({
            dt: HOJE,
            cat: radioVal($("gCat"), "k"),
            desc: $("gD").value.trim(),
            v: c,
            pay,
          });
          closeDialog();
          render();
          const alerta = alertaLimite(antes, L);
          vibrar(alerta ? [40, 60, 40] : 15);
          toast(
            `Gasto de ${S.prefs.priv ? "R$ ••••" : brl(c)} salvo · ` +
              (alerta || "limites recalculados"),
          );
        };

        /* ---------- Receita ---------- */
        $("rTipo").insertAdjacentHTML(
          "beforeend",
          Object.entries(RT)
            .map(
              ([k, [n, i]]) =>
                `<button type="button" class="chip" role="radio" data-k="${k}" aria-checked="${k === "extra"}" tabindex="${k === "extra" ? 0 : -1}"><span style="color:var(--success)">${ic(i)}</span>${n}</button>`,
            )
            .join(""),
        );
        radioGroup($("rTipo"), (b) => {
          if (b.dataset.k === "salario") {
            $("rRec").setAttribute("aria-checked", "true");
          }
          prevR();
        });
        ["rRec", "rFora"].forEach(
          (id) =>
            ($(id).onclick = () => {
              const b = $(id);
              b.setAttribute(
                "aria-checked",
                b.getAttribute("aria-checked") !== "true",
              );
              prevR();
            }),
        );
        function prevR() {
          const c = parseBRL($("rV").value),
            pv = $("rPrev"),
            fora = $("rFora").getAttribute("aria-checked") === "true",
            tipo = radioVal($("rTipo"), "k");
          if (!centsOk(c)) {
            pv.innerHTML =
              "Receitas extras aumentam o limite do ciclo, a menos que fiquem fora do orçamento.";
            return;
          }
          if (tipo === "salario") {
            pv.innerHTML =
              "O salário do ciclo já está no perfil. Registrar aqui atualiza a renda mensal para este valor.";
            return;
          }
          if (fora) {
            pv.innerHTML = `Fica guardada: ${money(c)} entram na conta sem mudar seus limites (RN06).`;
            return;
          }
          const Lx = calc([
            ...S.lanc,
            { tipo: "receita", rt: tipo, dt: HOJE, v: c },
          ]);
          pv.innerHTML = `Seu limite de hoje passa de ${money(L.dia.limite)} para <b>${money(Lx.dia.limite)}</b> (a receita é dividida pelos ${L.diasRest} dias restantes).`;
        }
        $("rV").oninput = prevR;
        $("sh-receita").onsubmit = (e) => {
          e.preventDefault();
          const c = parseBRL($("rV").value);
          if (!centsOk(c))
            return fieldErr(
              $("rV"),
              $("rErr"),
              "Informe um valor entre R$ 0,01 e R$ 10.000.000,00 (RN07).",
            );
          const dt = $("rData").value ? parseYmd($("rData").value) : null;
          if (!dt || dd(L.ciclo.ini, dt) < 0 || dd(dt, HOJE) < 0)
            return fieldErr(
              $("rData"),
              $("rErr"),
              `Escolha uma data entre ${dm(L.ciclo.ini)} e hoje.`,
            );
          fieldErr($("rV"), $("rErr"));
          $("rData").removeAttribute("aria-invalid");
          const rt = radioVal($("rTipo"), "k"),
            conta = $("rConta").value;
          if (rt === "salario") {
            S.perfil.renda = c;
            const s = S.lanc.find((l) => l.rt === "salario");
            if (s) s.v = c;
          }
          S.contas[conta] += c;
          add({
            tipo: "receita",
            rt,
            dt,
            desc: $("rD").value.trim(),
            v: c,
            conta,
            rec: $("rRec").getAttribute("aria-checked") === "true",
            fora: $("rFora").getAttribute("aria-checked") === "true",
          });
          closeDialog();
          render();
          vibrar();
          toast(
            `Receita de ${S.prefs.priv ? "R$ ••••" : brl(c)} registrada` +
              (rt !== "salario" &&
              $("rFora").getAttribute("aria-checked") !== "true"
                ? " · limites aumentaram"
                : ""),
          );
        };

        /* ---------- Transferência ---------- */
        const contaOpts = (sel) =>
          Object.entries(CONTA)
            .map(
              ([k, [n]]) =>
                `<option value="${k}"${k === sel ? " selected" : ""}>${n} · ${S.prefs.priv ? "R$ ••••" : brl(S.contas[k])}</option>`,
            )
            .join("");
        function prevT() {
          const c = parseBRL($("tV").value),
            de = $("tDe").value,
            para = $("tPara").value,
            pv = $("tPrev");
          if (de === para) {
            pv.textContent = "Escolha contas diferentes.";
            return;
          }
          let m = "";
          if (para === "reserva")
            m =
              "Enviar para a Reserva tira o valor do seu orçamento do ciclo e reduz os limites.";
          else if (de === "reserva")
            m =
              "Resgatar da Reserva devolve o valor ao orçamento do ciclo e aumenta os limites.";
          else m = "Entre conta corrente e carteira os limites não mudam.";
          if (centsOk(c) && (para === "reserva" || de === "reserva")) {
            const Lx = calc([
              ...S.lanc,
              { tipo: "transf", de, para, dt: HOJE, v: c },
            ]);
            m += ` Limite de hoje: ${money(L.dia.limite)} → <b>${money(Lx.dia.limite)}</b>.`;
          }
          pv.innerHTML = m;
        }
        ["tV", "tDe", "tPara"].forEach((id) =>
          $(id).addEventListener("input", prevT),
        );
        $("tSwap").onclick = () => {
          const a = $("tDe").value;
          $("tDe").value = $("tPara").value;
          $("tPara").value = a;
          prevT();
        };
        $("sh-transf").onsubmit = (e) => {
          e.preventDefault();
          const c = parseBRL($("tV").value),
            de = $("tDe").value,
            para = $("tPara").value;
          if (!centsOk(c))
            return fieldErr(
              $("tV"),
              $("tErr"),
              "Informe um valor entre R$ 0,01 e R$ 10.000.000,00 (RN07).",
            );
          if (de === para)
            return fieldErr(
              $("tPara"),
              $("tErr"),
              "Origem e destino precisam ser contas diferentes.",
            );
          if (c > S.contas[de])
            return fieldErr(
              $("tV"),
              $("tErr"),
              `Saldo insuficiente em ${CONTA[de][0]} (${fmt(S.contas[de])}).`,
            );
          fieldErr($("tV"), $("tErr"));
          $("tPara").removeAttribute("aria-invalid");
          S.contas[de] -= c;
          S.contas[para] += c;
          add({
            tipo: "transf",
            de,
            para,
            dt: HOJE,
            desc: $("tD").value.trim(),
            v: c,
          });
          closeDialog();
          render();
          vibrar();
          toast(
            `Transferência de ${S.prefs.priv ? "R$ ••••" : brl(c)} concluída`,
          );
        };

        /* abrir pelo menu radial */
        document.querySelectorAll(".ract").forEach(
          (b) =>
            (b.onclick = () => {
              const a = b.dataset.a,
                el = $("sh-" + a);
              el.reset?.();
              el.querySelectorAll(".err").forEach((x) => (x.textContent = ""));
              el.querySelectorAll("[aria-invalid]").forEach((x) =>
                x.removeAttribute("aria-invalid"),
              );
              el.querySelectorAll(".amt").forEach((x) =>
                x.removeAttribute("data-invalid"),
              );
              if (a === "gasto") prevG();
              if (a === "receita") {
                $("rData").value = ymd(HOJE);
                $("rData").min = ymd(L.ciclo.ini);
                $("rData").max = ymd(HOJE);
                $("rConta").innerHTML = contaOpts("corrente");
                $("rRec").setAttribute("aria-checked", "false");
                $("rFora").setAttribute("aria-checked", "false");
                prevR();
              }
              if (a === "transf") {
                $("tDe").innerHTML = contaOpts("corrente");
                $("tPara").innerHTML = contaOpts("reserva");
                prevT();
              }
              openDialog(el, fab);
            }),
        );

        /* ---------- eventos: Relatórios ---------- */
        radioGroup($("relPer"), (b) => {
          relP = b.dataset.p;
          renderRel();
          refreshMoney();
        });
        $("csv").onclick = async () => {
          const [a, b] = relRange(),
            q = (v) => `"${String(v).replace(/"/g, '""')}"`;
          const rows = S.lanc
            .filter((l) => dd(a, l.dt) >= 0 && dd(l.dt, b) >= 0)
            .map((l) =>
              [
                ymd(l.dt),
                l.tipo,
                l.tipo === "gasto"
                  ? CAT[l.cat][0]
                  : l.tipo === "receita"
                    ? RT[l.rt][0]
                    : `${l.de}>${l.para}`,
                l.desc || "",
                (l.tipo === "gasto" ? -l.v : l.v) / 100,
              ]
                .map(q)
                .join(";"),
            );
          const csv = ["data;tipo;categoria;descricao;valor", ...rows].join(
            "\n",
          );
          try {
            await navigator.clipboard.writeText(csv);
            toast(`CSV com ${rows.length} lançamentos copiado`);
          } catch {
            toast("Não foi possível copiar neste navegador");
          }
          logAct("Exportação de relatório CSV");
          renderSeg();
        };

        /* ---------- eventos: Orçamento ---------- */
        $("presets").addEventListener("click", (e) => {
          const b = e.target.closest("[data-m]");
          if (!b) return;
          draft.modelo = b.dataset.m;
          if (PRESETS[b.dataset.m]) draft.p = [...PRESETS[b.dataset.m]];
          buildOrc();
          $("presets").querySelector(`[data-m="${b.dataset.m}"]`).focus();
          refreshMoney();
        });
        $("sliders").addEventListener("input", (e) => {
          const i = +e.target.dataset.i;
          if (isNaN(i)) return;
          draft.p[i] = +e.target.value;
          const k =
            Object.keys(PRESETS).find(
              (k) => PRESETS[k] && PRESETS[k].join() === draft.p.join(),
            ) || "Personalizado";
          if (k !== draft.modelo) {
            draft.modelo = k;
            setRadio($("presets"), k);
          }
          updOrc();
          refreshMoney();
        });
        $("orcApply").onclick = () => {
          S.orc = { modelo: draft.modelo, p: [...draft.p] };
          render();
          logAct("Orçamento alterado para " + draft.modelo);
          renderSeg();
          toast(
            "Orçamento " + draft.modelo + " aplicado · limites recalculados",
          );
        };

        /* ---------- eventos: Segurança ---------- */
        document.querySelectorAll(".sw[data-k]").forEach(
          (b) =>
            (b.onclick = () => {
              const k = b.dataset.k,
                v = !getK(k);
              const done = () => {
                setK(k, v);
                syncSwitches();
                if (k.startsWith("prefs.c") || k === "prefs.movimento")
                  applyA11y();
                render();
                if (k.startsWith("prefs.")) {
                  salvarCfg();
                  fillCfg();
                  if (k === "prefs.haptico" && v) vibrar(30);
                }
              };
              if (k === "seg.twofa" && !v)
                return reauth(
                  "Desativar o 2FA deixa sua conta mais vulnerável.",
                  () => {
                    done();
                    logAct("2FA desativado");
                    renderSeg();
                    toast("2FA desativado. Recomendamos reativar.");
                  },
                );
              if (k === "seg.twofa" && v) {
                done();
                logAct("2FA reativado");
                renderSeg();
                return toast("2FA reativado com o app autenticador");
              }
              done();
            }),
        );
        $("lockSel").onchange = (e) => {
          S.seg.bloqueio = +e.target.value;
          renderSeg();
          toast("Bloqueio automático: " + e.target.selectedOptions[0].text);
        };
        $("devs").addEventListener("click", (e) => {
          const b = e.target.closest("[data-dev]");
          if (!b) return;
          const d = S.devices[+b.dataset.dev];
          ask(
            {
              title: "Encerrar sessão?",
              text: `${d.n} será desconectado e precisará entrar de novo (RF06).`,
              ok: "Encerrar",
              danger: true,
            },
            () => {
              S.devices = S.devices.filter((x) => x !== d);
              logAct("Sessão encerrada: " + d.n);
              renderSeg();
              toast("Sessão encerrada em " + d.n);
              $("h-seg").focus();
            },
          );
        });
        $("exp").onclick = () =>
          reauth("Exportar todos os seus dados.", async () => {
            const data = {
              perfil: {
                nome: S.perfil.nome,
                email: S.perfil.email,
                renda: S.perfil.renda / 100,
                diaPagamento: S.perfil.diaPagamento,
                frequencia: S.perfil.frequencia,
                fixas: S.perfil.fixas.map((f) => ({
                  descricao: f.d,
                  valor: f.v / 100,
                })),
              },
              orcamento: S.orc,
              lancamentos: S.lanc.map((l) => ({
                ...l,
                dt: ymd(l.dt),
                v: l.v / 100,
              })),
              consentimentos: {
                analytics: S.prefs.analytics,
                marketing: S.prefs.marketing,
              },
            };
            try {
              await navigator.clipboard.writeText(
                JSON.stringify(data, null, 2),
              );
              toast("JSON com todos os seus dados copiado (RF32)");
            } catch {
              toast("Arquivo JSON gerado (simulação)");
            }
            logAct("Exportação de dados (JSON)");
            renderSeg();
          });
        $("del").onclick = () =>
          ask(
            {
              title: "Excluir minha conta",
              text: "Seus dados serão apagados de forma definitiva em até 30 dias, inclusive dos backups no ciclo seguinte (RF33). Para confirmar, digite EXCLUIR.",
              ok: "Excluir conta",
              danger: true,
              input: {
                label: "Digite EXCLUIR",
                check: (v) =>
                  v.trim().toUpperCase() === "EXCLUIR"
                    ? null
                    : "Digite EXCLUIR para confirmar.",
              },
            },
            () =>
              reauth("Última etapa da exclusão.", () => {
                logAct("Solicitação de exclusão da conta");
                renderSeg();
                toast(
                  "Solicitação registrada. Exclusão em até 30 dias (simulação).",
                );
              }),
          );

        /* ---------- eventos: Perfil ---------- */
        radioGroup($("fFreq"));
        radioGroup($("fsSeg"), (b) => {
          S.prefs.fonte = +b.dataset.v;
          salvarCfg();
          applyA11y();
          drawLine();
          toast("Tamanho do texto: " + b.textContent);
        });
        /* ---------- eventos: Configurações ---------- */
        $("limSeg").addEventListener("click", (e) => {
          const b = e.target.closest("button[data-p]");
          if (!b) return;
          const p = +b.dataset.p,
            tem = S.prefs.limiares.includes(p);
          if (tem && S.prefs.limiares.length === 1)
            return toast("Escolha pelo menos um percentual, ou desligue os alertas.");
          S.prefs.limiares = tem
            ? S.prefs.limiares.filter((x) => x !== p)
            : [...S.prefs.limiares, p].sort((x, y) => x - y);
          salvarCfg();
          fillCfg();
          toast("Avisos em " + S.prefs.limiares.map((x) => x + "%").join(", "));
        });
        $("horaSel").onchange = (e) => {
          S.prefs.lembreteHora = e.target.value;
          salvarCfg();
          toast("Lembrete diário às " + e.target.value);
        };
        $("chkUpd").onclick = async () => {
          if (!swReg)
            return toast("A busca por atualização funciona no app publicado (HTTPS).");
          const b = $("chkUpd");
          b.disabled = true;
          b.textContent = "Procurando…";
          let falhou = false;
          try {
            await swReg.update();
          } catch {
            falhou = true;
          }
          await new Promise((r) => setTimeout(r, 1200));
          b.disabled = false;
          b.textContent = "Procurar atualização";
          if (falhou) return toast("Não foi possível verificar agora. Confira a internet.");
          if (swReg.waiting) {
            avisarAtualizacao(swReg.waiting);
            return toast("Nova versão encontrada");
          }
          toast(
            swReg.installing
              ? "Nova versão encontrada. Baixando…"
              : "Você já está na versão mais recente",
          );
        };
        $("resetCfg").onclick = () =>
          ask(
            {
              title: "Restaurar configurações?",
              text: "Aparência, acessibilidade e notificações voltam ao padrão. Seus dados, lançamentos e consentimentos não mudam.",
              ok: "Restaurar",
            },
            () => {
              Object.assign(S.prefs, JSON.parse(JSON.stringify(CFG_PADRAO)));
              try {
                localStorage.removeItem(CFG_KEY);
              } catch {}
              applyA11y();
              render();
              fillCfg();
              drawLine();
              toast("Configurações restauradas");
              $("h-cfg").focus();
            },
          );

        $("addFix").onclick = () => addFixRow().children[0].focus();
        $("perfForm").onsubmit = (e) => {
          e.preventDefault();
          const nome = $("fNome").value.trim().replace(/\s+/g, " ");
          if (nome.length < 2) {
            $("eNome").textContent = "Informe seu nome (mínimo 2 letras).";
            $("fNome").setAttribute("aria-invalid", "true");
            return $("fNome").focus();
          }
          $("eNome").textContent = "";
          $("fNome").removeAttribute("aria-invalid");
          const renda = parseBRL($("fRenda").value);
          if (!centsOk(renda))
            return fieldErr(
              $("fRenda"),
              $("eRenda"),
              "Informe uma renda válida.",
            );
          fieldErr($("fRenda"), $("eRenda"));
          const fixas = [];
          let bad = null;
          [...$("fFix").children].forEach((r) => {
            const d = r.children[0].value.trim(),
              v = parseBRL(r.children[1].value);
            if (!d && !r.children[1].value.trim()) return;
            if (!d || !centsOk(v)) {
              bad = bad || r.children[d ? 1 : 0];
              return;
            }
            fixas.push({ d, v });
          });
          if (bad) {
            $("eFix").textContent =
              "Preencha descrição e valor válido em todas as despesas fixas.";
            return bad.focus();
          }
          const pou = Math.round((renda * S.orc.p[2]) / 100),
            tf = fixas.reduce((s, f) => s + f.v, 0);
          if (tf + pou >= renda) {
            $("eFix").textContent =
              `Fixas (${brl(tf)}) + poupança (${brl(pou)}) não podem passar da renda.`;
            return $("fFix").querySelector("input")?.focus();
          }
          $("eFix").textContent = "";
          Object.assign(S.perfil, {
            nome,
            renda,
            fixas,
            diaPagamento: +$("fDia").value,
            frequencia: radioVal($("fFreq"), "v"),
          });
          const s = S.lanc.find((l) => l.rt === "salario");
          if (s) {
            s.v = renda;
            s.dt = cicloDe(HOJE, S.perfil.diaPagamento).ini;
          }
          render();
          fillPerfil();
          logAct("Perfil atualizado");
          renderSeg();
          toast("Perfil salvo · limites recalculados");
        };
        $("logout").onclick = () =>
          ask(
            {
              title: "Sair da conta?",
              text: "Você precisará da senha e do 2FA para entrar de novo neste aparelho.",
              ok: "Sair",
            },
            () => toast("Sessão encerrada (simulação)"),
          );

        /* ---------- início ---------- */
        carregarCfg();
        S.prefs.priv = S.prefs.privInicio;
        setEye();
        applyA11y();
        render();
        show("inicio", false);
        const ro = new ResizeObserver(
          () => L && !$("v-inicio").hidden && drawLine(),
        );
        ro.observe($("line"));
        sysReduce.addEventListener?.("change", () => render());

        /* ---------- app instalável (PWA) ---------- */
        const instalado =
          matchMedia("(display-mode: standalone)").matches ||
          navigator.standalone === true ||
          !!window.Capacitor; // dentro do app das lojas (Capacitor)
        const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
        if (instalado) $("installCard").hidden = true;
        else if (ios)
          $("installTxt").textContent =
            "No iPhone: toque em Compartilhar (quadrado com seta) e depois em “Adicionar à Tela de Início”.";
        else
          $("installTxt").textContent +=
            " No Android, use também o menu ⋮ do Chrome > “Instalar app”.";
        let installEvt = null;
        addEventListener("beforeinstallprompt", (e) => {
          e.preventDefault();
          installEvt = e;
          $("installBtn").hidden = false;
        });
        $("installBtn").onclick = async () => {
          if (!installEvt) return;
          installEvt.prompt();
          const { outcome } = await installEvt.userChoice;
          installEvt = null;
          $("installBtn").hidden = true;
          toast(outcome === "accepted" ? "FinControl instalado" : "Instalação cancelada");
        };
        addEventListener("appinstalled", () => ($("installCard").hidden = true));
        /* ---------- atualização remota: aviso "Nova versão disponível" ---------- */
        // Pergunta a versão a um service worker (resposta por MessageChannel).
        const versaoDe = (sw) =>
          new Promise((ok) => {
            if (!sw) return ok(null);
            const ch = new MessageChannel();
            ch.port1.onmessage = (e) => ok(e.data);
            sw.postMessage("VERSAO", [ch.port2]);
            setTimeout(() => ok(null), 2000);
          });
        let swNovo = null,
          swReg = null;
        async function avisarAtualizacao(sw) {
          swNovo = sw;
          const info = await versaoDe(sw);
          $("updTxt").textContent = info
            ? `Versão ${info.versao} disponível. ${info.novidades}`
            : "Uma nova versão do FinControl está disponível.";
          $("upd").hidden = false;
        }
        $("updBtn").onclick = () => {
          if (!swNovo) return location.reload();
          $("updBtn").disabled = true;
          $("updBtn").textContent = "Atualizando…";
          swNovo.postMessage("ATUALIZAR");
          setTimeout(() => location.reload(), 4000); // garantia, se o navegador não avisar a troca
        };
        $("updX").onclick = () => ($("upd").hidden = true);

        // Service worker: só em HTTPS/localhost e fora do app das lojas.
        if ("serviceWorker" in navigator && isSecureContext && !window.Capacitor) {
          const tinhaControle = !!navigator.serviceWorker.controller;
          let recarregando = false;
          navigator.serviceWorker.addEventListener("controllerchange", () => {
            // primeira instalação não recarrega; troca de versão sim
            if (!tinhaControle || recarregando) return;
            recarregando = true;
            location.reload();
          });
          navigator.serviceWorker
            .register("../sw.js", { scope: "../" })
            .then((reg) => {
              navigator.serviceWorker.ready
                .then((r) => versaoDe(r.active))
                .then((i) => i && ($("appVer").textContent = i.versao));
              swReg = reg;
              if (reg.waiting && navigator.serviceWorker.controller) avisarAtualizacao(reg.waiting);
              reg.addEventListener("updatefound", () => {
                const sw = reg.installing;
                sw?.addEventListener("statechange", () => {
                  if (sw.state === "installed" && navigator.serviceWorker.controller) avisarAtualizacao(sw);
                });
              });
              // procura versão nova ao voltar para o app e a cada 30 min com ele aberto
              const checar = () => reg.update().catch(() => {});
              document.addEventListener("visibilitychange", () => document.visibilityState === "visible" && checar());
              setInterval(checar, 30 * 60 * 1000);
            })
            .catch(() => {}); // ex.: dentro do artifact, onde é bloqueado
        }
      }
    
