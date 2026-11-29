
      "use strict";
      /* ================= DATA ================= */
      var CATS = [
        { id: "housing",   name: "Housing",            budget: 1850, kind: "need",   color: "#1e6b4f" },
        { id: "groceries", name: "Groceries",          budget: 720,  kind: "need",   color: "#7a9e43" },
        { id: "utilities", name: "Utilities & phones", budget: 310,  kind: "need",   color: "#2f5d7c" },
        { id: "transport", name: "Transport",          budget: 420,  kind: "need",   color: "#4f7fa0" },
        { id: "health",    name: "Health",             budget: 240,  kind: "need",   color: "#3f8f7a" },
        { id: "kids",      name: "Kids & school",      budget: 260,  kind: "need",   color: "#8a6d3b" },
        { id: "dining",    name: "Dining out",         budget: 300,  kind: "want",   color: "#c77d2a" },
        { id: "fun",       name: "Entertainment",      budget: 180,  kind: "want",   color: "#b0562f" },
        { id: "shopping",  name: "Shopping",           budget: 350,  kind: "want",   color: "#96506e" },
        { id: "personal",  name: "Personal care",      budget: 120,  kind: "want",   color: "#6e5a8e" },
        { id: "subs",      name: "Subscriptions",      budget: 85,   kind: "want",   color: "#5a7d8e" },
        { id: "misc",      name: "Gifts & misc.",      budget: 150,  kind: "want",   color: "#7d7466" },
        { id: "savings",   name: "Savings transfer",   budget: 1000, kind: "saving", color: "#274156" }
      ];
      var INCOME_CAT = { id: "income", name: "Income", color: "#1e6b4f" };

      /* amount: positive = money in (income), negative = money out */
      var TX = [
        /* ---- November 2026 ---- */
        { d: "2026-11-01", desc: "Salary — Alex (City Schools)", cat: "income", amt: 4280.00, acc: "Joint checking" },
        { d: "2026-11-01", desc: "Rent — Maple St apartment", cat: "housing", amt: -1795.00, acc: "Joint checking" },
        { d: "2026-11-01", desc: "Transit passes ×2", cat: "transport", amt: -110.00, acc: "Sam card ··9023" },
        { d: "2026-11-01", desc: "Streambox video", cat: "subs", amt: -15.49, acc: "Alex card ··4417" },
        { d: "2026-11-02", desc: "Market Basket — weekly shop", cat: "groceries", amt: -132.40, acc: "Joint checking" },
        { d: "2026-11-02", desc: "FitLife gym membership", cat: "health", amt: -58.00, acc: "Alex card ··4417" },
        { d: "2026-11-03", desc: "Renter's insurance", cat: "housing", amt: -38.00, acc: "Joint checking" },
        { d: "2026-11-04", desc: "Fuel — Shell, SE Morrison", cat: "transport", amt: -52.30, acc: "Alex card ··4417" },
        { d: "2026-11-04", desc: "School lunch account top-up", cat: "kids", amt: -60.00, acc: "Joint checking" },
        { d: "2026-11-05", desc: "Electric bill — Portland General", cat: "utilities", amt: -96.20, acc: "Joint checking" },
        { d: "2026-11-06", desc: "Trader Joe's", cat: "groceries", amt: -88.15, acc: "Sam card ··9023" },
        { d: "2026-11-06", desc: "Music streaming", cat: "subs", amt: -11.99, acc: "Sam card ··9023" },
        { d: "2026-11-07", desc: "Dinner — Pok Pok (with the Patels)", cat: "dining", amt: -64.50, acc: "Alex card ··4417" },
        { d: "2026-11-08", desc: "Water & sewer bill", cat: "utilities", amt: -52.40, acc: "Joint checking" },
        { d: "2026-11-09", desc: "Freelance design — Hartley Studio", cat: "income", amt: 320.00, acc: "Joint checking" },
        { d: "2026-11-09", desc: "Pharmacy — prescriptions", cat: "health", amt: -28.60, acc: "Sam card ··9023" },
        { d: "2026-11-10", desc: "Costco — bulk shop", cat: "groceries", amt: -121.60, acc: "Joint checking" },
        { d: "2026-11-10", desc: "Cloud storage plan", cat: "subs", amt: -9.99, acc: "Alex card ··4417" },
        { d: "2026-11-11", desc: "Winter coats — Target", cat: "shopping", amt: -86.40, acc: "Sam card ··9023" },
        { d: "2026-11-12", desc: "Fiber internet — CenturyLink", cat: "utilities", amt: -69.00, acc: "Joint checking" },
        { d: "2026-11-13", desc: "Lunch — food trucks", cat: "dining", amt: -42.80, acc: "Alex card ··4417" },
        { d: "2026-11-14", desc: "Salary — Sam (Northwest Health)", cat: "income", amt: 2560.00, acc: "Joint checking" },
        { d: "2026-11-14", desc: "Market Basket — weekly shop", cat: "groceries", amt: -96.30, acc: "Joint checking" },
        { d: "2026-11-14", desc: "Haircut — Alex", cat: "personal", amt: -35.00, acc: "Cash" },
        { d: "2026-11-15", desc: "Mobile phones — T-Mobile (2 lines)", cat: "utilities", amt: -84.00, acc: "Joint checking" },
        { d: "2026-11-15", desc: "Transfer to savings", cat: "savings", amt: -800.00, acc: "Joint checking" },
        { d: "2026-11-15", desc: "Cinema — family matinee", cat: "fun", amt: -38.00, acc: "Sam card ··9023" },
        { d: "2026-11-16", desc: "School books & supplies", cat: "kids", amt: -34.50, acc: "Sam card ··9023" },
        { d: "2026-11-17", desc: "Fuel — Chevron, Burnside", cat: "transport", amt: -48.90, acc: "Alex card ··4417" },
        { d: "2026-11-17", desc: "News subscription — The Oregonian", cat: "subs", amt: -15.00, acc: "Alex card ··4417" },
        { d: "2026-11-18", desc: "Card cashback credit", cat: "income", amt: 48.00, acc: "Alex card ··4417" },
        { d: "2026-11-18", desc: "Dentist — check-up copay", cat: "health", amt: -45.00, acc: "Joint checking" },
        { d: "2026-11-19", desc: "Aldi — top-up shop", cat: "groceries", amt: -74.85, acc: "Sam card ··9023" },
        { d: "2026-11-19", desc: "Household supplies — IKEA", cat: "shopping", amt: -47.25, acc: "Joint checking" },
        { d: "2026-11-20", desc: "Car insurance — Geico", cat: "transport", amt: -132.00, acc: "Joint checking" },
        { d: "2026-11-20", desc: "Toiletries — Walgreens", cat: "personal", amt: -22.80, acc: "Sam card ··9023" },
        { d: "2026-11-21", desc: "Parking — downtown garage", cat: "transport", amt: -18.00, acc: "Cash" },
        { d: "2026-11-21", desc: "Anniversary dinner — Andina", cat: "dining", amt: -88.20, acc: "Joint checking" },
        { d: "2026-11-22", desc: "Youth soccer fees", cat: "kids", amt: -75.00, acc: "Joint checking" },
        { d: "2026-11-23", desc: "Market Basket — weekly shop", cat: "groceries", amt: -118.20, acc: "Joint checking" },
        { d: "2026-11-23", desc: "Birthday gift — Sam's sister", cat: "misc", amt: -40.00, acc: "Sam card ··9023" },
        { d: "2026-11-24", desc: "OMSI museum — family day", cat: "fun", amt: -42.00, acc: "Alex card ··4417" },
        { d: "2026-11-25", desc: "Running shoes — Sam", cat: "shopping", amt: -72.00, acc: "Sam card ··9023" },
        { d: "2026-11-26", desc: "Trader Joe's — holiday extras", cat: "groceries", amt: -58.40, acc: "Joint checking" },
        { d: "2026-11-26", desc: "Postage & cards", cat: "misc", amt: -12.60, acc: "Cash" },
        { d: "2026-11-27", desc: "Takeaway — Thai Basil", cat: "dining", amt: -36.40, acc: "Alex card ··4417" },
        { d: "2026-11-28", desc: "Board game — family night", cat: "fun", amt: -29.99, acc: "Sam card ··9023" },
        /* ---- October 2026 ---- */
        { d: "2026-10-01", desc: "Salary — Alex (City Schools)", cat: "income", amt: 4280.00, acc: "Joint checking" },
        { d: "2026-10-01", desc: "Rent — Maple St apartment", cat: "housing", amt: -1795.00, acc: "Joint checking" },
        { d: "2026-10-03", desc: "Market Basket — weekly shop", cat: "groceries", amt: -141.20, acc: "Joint checking" },
        { d: "2026-10-05", desc: "Electric bill — Portland General", cat: "utilities", amt: -88.40, acc: "Joint checking" },
        { d: "2026-10-07", desc: "Fuel — Shell, SE Morrison", cat: "transport", amt: -55.10, acc: "Alex card ··4417" },
        { d: "2026-10-09", desc: "Trader Joe's", cat: "groceries", amt: -92.60, acc: "Sam card ··9023" },
        { d: "2026-10-12", desc: "Fiber internet — CenturyLink", cat: "utilities", amt: -69.00, acc: "Joint checking" },
        { d: "2026-10-14", desc: "Salary — Sam (Northwest Health)", cat: "income", amt: 2560.00, acc: "Joint checking" },
        { d: "2026-10-15", desc: "Mobile phones — T-Mobile (2 lines)", cat: "utilities", amt: -84.00, acc: "Joint checking" },
        { d: "2026-10-15", desc: "Transfer to savings", cat: "savings", amt: -750.00, acc: "Joint checking" },
        { d: "2026-10-17", desc: "Costco — bulk shop", cat: "groceries", amt: -128.90, acc: "Joint checking" },
        { d: "2026-10-19", desc: "Car insurance — Geico", cat: "transport", amt: -132.00, acc: "Joint checking" },
        { d: "2026-10-21", desc: "Dinner — Screen Door", cat: "dining", amt: -71.30, acc: "Alex card ··4417" },
        { d: "2026-10-24", desc: "Halloween costumes & candy", cat: "kids", amt: -64.80, acc: "Sam card ··9023" },
        { d: "2026-10-26", desc: "Market Basket — weekly shop", cat: "groceries", amt: -119.45, acc: "Joint checking" },
        { d: "2026-10-28", desc: "Car repair — brake pads", cat: "transport", amt: -286.00, acc: "Joint checking" },
        { d: "2026-10-30", desc: "Freelance design — Hartley Studio", cat: "income", amt: 300.00, acc: "Joint checking" },
        /* ---- September 2026 ---- */
        { d: "2026-09-01", desc: "Salary — Alex (City Schools)", cat: "income", amt: 4280.00, acc: "Joint checking" },
        { d: "2026-09-01", desc: "Rent — Maple St apartment", cat: "housing", amt: -1795.00, acc: "Joint checking" },
        { d: "2026-09-04", desc: "Market Basket — weekly shop", cat: "groceries", amt: -136.75, acc: "Joint checking" },
        { d: "2026-09-06", desc: "Back-to-school clothes", cat: "kids", amt: -118.60, acc: "Sam card ··9023" },
        { d: "2026-09-08", desc: "Electric bill — Portland General", cat: "utilities", amt: -92.15, acc: "Joint checking" },
        { d: "2026-09-11", desc: "Trader Joe's", cat: "groceries", amt: -84.20, acc: "Sam card ··9023" },
        { d: "2026-09-14", desc: "Salary — Sam (Northwest Health)", cat: "income", amt: 2560.00, acc: "Joint checking" },
        { d: "2026-09-15", desc: "Mobile phones — T-Mobile (2 lines)", cat: "utilities", amt: -84.00, acc: "Joint checking" },
        { d: "2026-09-15", desc: "Transfer to savings", cat: "savings", amt: -750.00, acc: "Joint checking" },
        { d: "2026-09-18", desc: "Costco — bulk shop", cat: "groceries", amt: -124.30, acc: "Joint checking" },
        { d: "2026-09-20", desc: "Car insurance — Geico", cat: "transport", amt: -132.00, acc: "Joint checking" },
        { d: "2026-09-23", desc: "Dinner — Pok Pok", cat: "dining", amt: -58.90, acc: "Alex card ··4417" },
        { d: "2026-09-27", desc: "Market Basket — weekly shop", cat: "groceries", amt: -112.85, acc: "Joint checking" }
      ];

      var BILLS = [
        { name: "Rent — Maple St apartment", amount: 1795.00, due: "2026-12-01", note: "Bank transfer · Monthly", paid: false },
        { name: "Electric — Portland General", amount: 104.00, due: "2026-12-05", note: "Autopay · estimated, winter rate", paid: false },
        { name: "Renter's insurance", amount: 38.00, due: "2026-12-03", note: "Autopay · Monthly", paid: false },
        { name: "Fiber internet — CenturyLink", amount: 69.00, due: "2026-12-12", note: "Autopay · Monthly", paid: false },
        { name: "Mobile phones — T-Mobile", amount: 84.00, due: "2026-12-15", note: "Autopay · 2 lines", paid: false },
        { name: "Car insurance — Geico", amount: 132.00, due: "2026-12-20", note: "Autopay · Monthly", paid: false },
        { name: "Water & sewer", amount: 54.00, due: "2026-11-28", note: "Paid from joint checking", paid: true },
        { name: "FitLife gym", amount: 58.00, due: "2026-11-02", note: "Card ··4417", paid: true },
        { name: "Streambox video", amount: 15.49, due: "2026-11-01", note: "Card ··4417", paid: true }
      ];

      var GOALS = [
        { name: "Emergency fund", target: 12000, saved: 8450, deadline: "2027-03", account: "High-yield savings ··7781" },
        { name: "Lisbon trip — May 2027", target: 3200, saved: 1875, deadline: "2027-04", account: "High-yield savings ··7781" },
        { name: "Replace the car (2021 → newer)", target: 9000, saved: 3300, deadline: "2027-09", account: "Brokerage ··3305" },
        { name: "Home deposit", target: 40000, saved: 11240, deadline: "2028-06", account: "High-yield savings ··7781" }
      ];

      /* Closed months (aggregates only) for the 6-month trend */
      var HISTORY = [
        { m: "2026-06", label: "Jun", income: 6840, spent: 5230 },
        { m: "2026-07", label: "Jul", income: 6840, spent: 5615 },
        { m: "2026-08", label: "Aug", income: 7160, spent: 5480 }
      ];

      var state = { month: "2026-11", txSeq: 0 };
      TX.forEach(function (t) { t.id = ++state.txSeq; });

      /* ================= HELPERS ================= */
      function $(id) { return document.getElementById(id); }
      function money(n) {
        var s = Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return (n < 0 ? "-$" : "$") + s;
      }
      function money0(n) { return (n < 0 ? "-$" : "$") + Math.abs(Math.round(n)).toLocaleString("en-US"); }
      function catById(id) {
        if (id === "income") return INCOME_CAT;
        for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
        return { id: id, name: id, color: "#7d7466", budget: 0, kind: "want" };
      }
      function monthTx(m) { return TX.filter(function (t) { return t.d.slice(0, 7) === m; }); }
      function totals(m) {
        var inc = 0, out = 0, byCat = {};
        monthTx(m).forEach(function (t) {
          if (t.amt >= 0) inc += t.amt;
          else { out += -t.amt; byCat[t.cat] = (byCat[t.cat] || 0) + (-t.amt); }
        });
        return { income: inc, spent: out, left: inc - out, byCat: byCat };
      }
      function fmtDate(iso) {
        var p = iso.split("-");
        var names = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        return names[parseInt(p[1], 10) - 1] + " " + parseInt(p[2], 10);
      }
      function monthName(m) {
        var names = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        var p = m.split("-");
        return names[parseInt(p[1], 10) - 1] + " " + p[0];
      }
      function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
      }
      function pct(part, whole) { return whole > 0 ? Math.round((part / whole) * 100) : 0; }

      /* ================= NAV ================= */
      function gotoPage(name) {
        var tabs = document.querySelectorAll("nav.tabs button");
        tabs.forEach(function (b) { b.setAttribute("aria-selected", b.getAttribute("data-page") === name ? "true" : "false"); });
        document.querySelectorAll("main section.page").forEach(function (s) {
          s.classList.toggle("active", s.id === "page-" + name);
        });
        window.scrollTo({ top: 0 });
      }
      document.querySelectorAll("nav.tabs button").forEach(function (b) {
        b.addEventListener("click", function () { gotoPage(b.getAttribute("data-page")); });
      });
      document.querySelectorAll("[data-goto]").forEach(function (b) {
        b.addEventListener("click", function () { gotoPage(b.getAttribute("data-goto")); });
      });

      /* ================= OVERVIEW ================= */
      function renderKpis() {
        var t = totals(state.month);
        var planned = CATS.reduce(function (s, c) { return s + c.budget; }, 0);
        var rate = t.income > 0 ? Math.round(((t.income - t.spent) / t.income) * 100) : 0;
        var savedTx = t.byCat["savings"] || 0;
        $("kpis").innerHTML =
          kpi("Income", money(t.income), monthName(state.month) + " · " + monthTx(state.month).filter(function (x) { return x.amt >= 0; }).length + " payments in") +
          kpi("Spent", money(t.spent), "of " + money0(planned) + " planned across " + CATS.length + " categories") +
          kpi("Left over", money(t.left), t.left >= 0 ? "Unallocated — move it to a goal before it drifts" : "Over income this month — see the budget plan") +
          kpi("Kept", rate + "%", "of income not spent — " + money(savedTx) + " of it already moved to savings");
        function kpi(label, value, sub) {
          return '<div class="card kpi"><div class="label">' + label + '</div><div class="value num">' + value + '</div><div class="sub">' + sub + "</div></div>";
        }
      }

      function renderDonut() {
        var t = totals(state.month);
        var entries = CATS.map(function (c) { return { c: c, v: t.byCat[c.id] || 0 }; })
          .filter(function (e) { return e.v > 0; })
          .sort(function (a, b) { return b.v - a.v; });
        var total = t.spent || 1;
        var cx = 110, cy = 110, r = 86, sw = 34, circ = 2 * Math.PI * r;
        var offset = 0, parts = "";
        entries.forEach(function (e) {
          var frac = e.v / total;
          var len = Math.max(frac * circ - 2, 0.5);
          parts += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="' + e.c.color +
            '" stroke-width="' + sw + '" stroke-dasharray="' + len + " " + (circ - len) +
            '" stroke-dashoffset="' + (-offset) + '" transform="rotate(-90 ' + cx + " " + cy + ')"/>';
          offset += frac * circ;
        });
        $("donutBox").innerHTML =
          '<svg viewBox="0 0 220 220" role="img" aria-label="Spending by category chart">' + parts +
          '<text x="110" y="103" text-anchor="middle" font-family="Georgia,serif" font-size="17" fill="currentColor">' + money0(total) + "</text>" +
          '<text x="110" y="122" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65">spent in ' + monthName(state.month).split(" ")[0] + "</text></svg>";
        $("donutLegend").innerHTML = entries.slice(0, 7).map(function (e) {
          return '<li><span class="lname"><span class="dot" style="background:' + e.c.color + '"></span>' + esc(e.c.name) +
            '</span><span class="num">' + money(e.v) + " · " + pct(e.v, total) + "%</span></li>";
        }).join("");
      }

      function ruleSplit(m) {
        var t = totals(m), needs = 0, wants = 0, sav = 0;
        CATS.forEach(function (c) {
          var v = t.byCat[c.id] || 0;
          if (c.kind === "need") needs += v; else if (c.kind === "want") wants += v; else sav += v;
        });
        return { t: t, needs: needs, wants: wants, sav: sav };
      }
      function renderRule() {
        var r = ruleSplit(state.month);
        var inc = r.t.income || 1;
        function row(label, val, targetPct, color) {
          var p = Math.round((val / inc) * 100);
          var w = Math.min(p, 100);
          return '<div class="bar-row" style="margin-bottom:12px"><span><b>' + label + '</b> <span class="hint">target ' + targetPct + "%</span></span>" +
            '<span class="num"><b>' + money(val) + "</b> · " + p + '%</span>' +
            '<span class="bar"><i style="width:' + w + "%;background:" + color + '"></i></span></div>';
        }
        $("ruleBox").innerHTML =
          row("Needs", r.needs, 50, "var(--green)") +
          row("Wants", r.wants, 30, "var(--amber)") +
          row("Savings", r.sav, 20, "var(--blue)") +
          '<p class="hint" style="margin:2px 0 0">' + ruleVerdict(r) + "</p>";
      }
      function ruleVerdict(r) {
        var inc = r.t.income || 1;
        var np = (r.needs / inc) * 100, wp = (r.wants / inc) * 100, sp = (r.sav / inc) * 100;
        if (np <= 52 && sp >= 15) return "Close to the guide: needs are contained and savings are close to the 20% mark — the strongest month this autumn.";
        if (np > 60) return "Needs are running hot at " + Math.round(np) + "% of take-home pay. Housing is the lever: everything else is small by comparison.";
        if (sp < 10) return "Savings are thin at " + Math.round(sp) + "% — the transfer on payday is what protects this; keep it automatic.";
        return "Wants are at " + Math.round(wp) + "% of income against a 30% guide — comfortable, with room to redirect a little to goals.";
      }

      function renderHealth() {
        var t = totals(state.month);
        var planned = CATS.reduce(function (s, c) { return s + c.budget; }, 0);
        var usedPct = pct(t.spent, planned);
        var over = CATS.filter(function (c) { return (t.byCat[c.id] || 0) > c.budget; });
        var score = 100;
        score -= Math.max(0, usedPct - 85) * 1.2;
        score -= over.length * 6;
        if (t.left < 0) score -= 15;
        score = Math.max(5, Math.min(98, Math.round(score)));
        var word = score >= 80 ? "On track" : score >= 60 ? "Mostly on track" : "Needs attention";
        var col = score >= 80 ? "var(--green)" : score >= 60 ? "var(--amber)" : "var(--red)";
        $("healthBox").innerHTML =
          '<div style="display:flex;align-items:baseline;gap:12px"><span style="font-family:Georgia,serif;font-size:2.2rem;color:' + col + '">' + score + '</span>' +
          '<span><b>' + word + '</b><br><span class="hint">' + money(t.spent) + " of " + money0(planned) + " planned (" + usedPct + "% used)</span></span></div>" +
          '<div class="bar" style="margin:12px 0"><i style="width:' + usedPct + "%;background:" + col + '"></i></div>' +
          "<p class=\"hint\" style=\"margin:0\">" +
          (over.length === 0
            ? "No category is over its limit this month."
            : over.length + (over.length === 1 ? " category is" : " categories are") + " over limit: " + over.map(function (c) { return esc(c.name); }).join(", ") + ".") +
          " " + money(t.left) + " of income is still unspent.</p>";
      }

      function txRowHtml(t, showDelete) {
        var c = catById(t.cat);
        return '<div class="tx"><span class="date num">' + fmtDate(t.d) + '</span>' +
          '<span class="desc">' + esc(t.desc) + '<span class="catlabel">' + esc(c.name) + " · " + esc(t.acc) + "</span></span>" +
          '<span class="amt num ' + (t.amt >= 0 ? "pos" : "") + '">' + (t.amt >= 0 ? "+" : "") + money(t.amt).replace("$-", "-$") + "</span>" +
          (showDelete ? '<button class="icon-btn" data-del="' + t.id + '" aria-label="Delete ' + esc(t.desc) + '" title="Delete">×</button>' : "<span></span>") +
          "</div>";
      }
      function renderMini() {
        var recent = monthTx(state.month).slice().sort(function (a, b) { return b.d.localeCompare(a.d) || b.id - a.id; }).slice(0, 5);
        $("recentTx").innerHTML = recent.map(function (t) { return txRowHtml(t, false); }).join("");
        var upcoming = BILLS.filter(function (b) { return !b.paid; }).slice().sort(function (a, b) { return a.due.localeCompare(b.due); }).slice(0, 4);
        $("miniBills").innerHTML = upcoming.map(function (b) {
          var p = b.due.split("-");
          return '<div class="bill" style="grid-template-columns:52px 1fr auto"><span class="due"><b class="num">' + parseInt(p[2], 10) + '</b><span>' + fmtDate(b.due).split(" ")[0] + '</span></span>' +
            '<span class="bname">' + esc(b.name) + '<span class="bmeta">' + esc(b.note) + '</span></span>' +
            '<span class="bamt num">' + money(b.amount) + "</span></div>";
        }).join("");
      }

      /* ================= BUDGET PAGE ================= */
      function renderCats() {
        var t = totals(state.month);
        $("catList").innerHTML = CATS.map(function (c) {
          var spent = t.byCat[c.id] || 0;
          var p = c.budget > 0 ? Math.round((spent / c.budget) * 100) : 0;
          var cls = p > 100 ? "over" : p >= 85 ? "near" : "";
          var tag = p > 100 ? '<span class="tag over">Over by ' + money(spent - c.budget) + "</span>"
            : p >= 85 ? '<span class="tag near">' + p + "% used</span>"
            : '<span class="tag ok">' + money(c.budget - spent) + " left</span>";
          return '<div class="cat"><div class="cat-head"><span class="cat-name"><span class="dot" style="background:' + c.color + '"></span>' +
            esc(c.name) + " " + tag + '</span>' +
            '<span class="cat-figs num"><b>' + money(spent) + '</b> of <span class="budget-edit">$<input type="number" min="0" step="5" value="' + c.budget +
            '" data-budget="' + c.id + '" aria-label="Monthly limit for ' + esc(c.name) + '" /></span></span></div>' +
            '<span class="bar"><i class="' + cls + '" style="width:' + Math.min(p, 100) + '%"></i></span></div>';
        }).join("");
        var planned = CATS.reduce(function (s, c) { return s + c.budget; }, 0);
        $("budgetTotals").innerHTML = "<b>" + money(t.spent) + "</b> spent of <b>" + money0(planned) + "</b> planned · income " + money(t.income) + " · left over <b>" + money(t.left) + "</b>";
        document.querySelectorAll("[data-budget]").forEach(function (inp) {
          inp.addEventListener("change", function () {
            var c = catById(inp.getAttribute("data-budget"));
            var v = parseFloat(inp.value);
            if (!isNaN(v) && v >= 0) { c.budget = v; renderAll(); }
          });
        });
      }

      /* ================= TRANSACTIONS PAGE ================= */
      function fillCatSelects() {
        var opts = CATS.map(function (c) { return '<option value="' + c.id + '">' + esc(c.name) + "</option>"; }).join("");
        $("txCat").innerHTML = opts + '<option value="income">Income</option>';
        $("txFilterCat").innerHTML = '<option value="">All categories</option>' + opts + '<option value="income">Income</option>';
      }
      function renderTx() {
        var q = $("txSearch").value.trim().toLowerCase();
        var fc = $("txFilterCat").value;
        var ft = $("txFilterType").value;
        var list = monthTx(state.month).filter(function (t) {
          if (q && t.desc.toLowerCase().indexOf(q) === -1) return false;
          if (fc && t.cat !== fc) return false;
          if (ft === "expense" && t.amt >= 0) return false;
          if (ft === "income" && t.amt < 0) return false;
          return true;
        }).sort(function (a, b) { return b.d.localeCompare(a.d) || b.id - a.id; });
        var sumOut = 0, sumIn = 0;
        list.forEach(function (t) { if (t.amt >= 0) sumIn += t.amt; else sumOut += -t.amt; });
        $("txSummary").textContent = list.length + (list.length === 1 ? " entry" : " entries") + " · in " + money(sumIn) + " · out " + money(sumOut) + " · net " + money(sumIn - sumOut);
        $("txList").innerHTML = list.length
          ? list.map(function (t) { return txRowHtml(t, true); }).join("")
          : '<p class="hint" style="padding:10px 0">No entries match that search. Clear the search or pick another category.</p>';
        document.querySelectorAll("[data-del]").forEach(function (b) {
          b.addEventListener("click", function () {
            var id = parseInt(b.getAttribute("data-del"), 10);
            TX = TX.filter(function (t) { return t.id !== id; });
            renderAll();
          });
        });
      }

      /* ================= BILLS PAGE ================= */
      function renderBills() {
        var unpaid = BILLS.filter(function (b) { return !b.paid; });
        var paidSum = BILLS.filter(function (b) { return b.paid; }).reduce(function (s, b) { return s + b.amount; }, 0);
        var unpaidSum = unpaid.reduce(function (s, b) { return s + b.amount; }, 0);
        var next = unpaid.slice().sort(function (a, b) { return a.due.localeCompare(b.due); })[0];
        $("billKpis").innerHTML =
          bkpi("Still to pay", money(unpaidSum), unpaid.length + " bills in this cycle") +
          bkpi("Already paid", money(paidSum), BILLS.length - unpaid.length + " bills settled") +
          bkpi("Next due", next ? fmtDate(next.due) : "—", next ? esc(next.name) + " · " + money(next.amount) : "Nothing outstanding");
        function bkpi(l, v, s) { return '<div class="card kpi"><div class="label">' + l + '</div><div class="value num" style="font-size:1.55rem">' + v + '</div><div class="sub">' + s + "</div></div>"; }

        $("billList").innerHTML = BILLS.slice().sort(function (a, b) { return a.due.localeCompare(b.due); }).map(function (b, i) {
          var p = b.due.split("-");
          var soon = !b.paid && b.due <= "2026-12-05";
          return '<div class="bill"><span class="due"><b class="num">' + parseInt(p[2], 10) + '</b><span>' + fmtDate(b.due).split(" ")[0] + " " + p[0] + '</span></span>' +
            '<span class="bname">' + esc(b.name) + '<span class="bmeta">' + esc(b.note) + '</span></span>' +
            '<span class="bamt num">' + money(b.amount) + "</span>" +
            '<button class="pill' + (b.paid ? " paid" : soon ? " soon" : "") + '" data-bill="' + BILLS.indexOf(b) + '">' + (b.paid ? "✓ Paid" : "Mark paid") + "</button></div>";
        }).join("");
        document.querySelectorAll("[data-bill]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            var b = BILLS[parseInt(btn.getAttribute("data-bill"), 10)];
            b.paid = !b.paid;
            renderAll();
          });
        });
      }

      /* ================= GOALS PAGE ================= */
      function monthsBetween(fromYm, toYm) {
        var a = fromYm.split("-"), b = toYm.split("-");
        return (parseInt(b[0], 10) - parseInt(a[0], 10)) * 12 + (parseInt(b[1], 10) - parseInt(a[1], 10));
      }
      function renderGoals() {
        $("goalList").innerHTML = GOALS.map(function (g, i) {
          var p = Math.min(100, Math.round((g.saved / g.target) * 100));
          var left = Math.max(0, g.target - g.saved);
          var months = Math.max(1, monthsBetween("2026-11", g.deadline));
          var pace = left / months;
          return '<div class="card goal"><div class="g-head"><h3>' + esc(g.name) + '</h3><span class="tag ' + (p >= 100 ? "ok" : "near") + '">' + p + "%</span></div>" +
            '<div class="g-amt num">' + money0(g.saved) + ' <span class="hint" style="font-size:0.95rem">of ' + money0(g.target) + "</span></div>" +
            '<span class="bar"><i style="width:' + p + '%"></i></span>' +
            '<p class="hint" style="margin:0">' + money0(left) + " to go · target " + monthName(g.deadline + "-01".slice(0, 7)) + " · " + money0(pace) + "/month keeps you on pace · " + esc(g.account) + "</p>" +
            '<form data-goal="' + i + '"><input type="number" min="1" step="1" placeholder="Add $ amount" aria-label="Contribution to ' + esc(g.name) + '" required />' +
            '<button class="btn small" type="submit">Add</button></form>' +
            '<p class="msg" data-goalmsg="' + i + '" role="status"></p></div>';
        }).join("");
        document.querySelectorAll("[data-goal]").forEach(function (f) {
          f.addEventListener("submit", function (ev) {
            ev.preventDefault();
            var i = parseInt(f.getAttribute("data-goal"), 10);
            var v = parseFloat(f.querySelector("input").value);
            if (!isNaN(v) && v > 0) {
              GOALS[i].saved = Math.min(GOALS[i].target, GOALS[i].saved + v);
              renderGoals();
              document.querySelector('[data-goalmsg="' + i + '"]').textContent = "Added " + money(v) + " — now at " + money0(GOALS[i].saved) + ".";
            }
          });
        });
      }

      /* ================= REPORT ================= */
      function allMonths() {
        var rows = HISTORY.slice();
        ["2026-09", "2026-10", "2026-11"].forEach(function (m) {
          var t = totals(m);
          rows.push({ m: m, label: monthName(m).slice(0, 3), income: t.income, spent: t.spent });
        });
        return rows;
      }
      function renderTrend() {
        var rows = allMonths();
        var max = 0;
        rows.forEach(function (r) { max = Math.max(max, r.income, r.spent); });
        max = Math.ceil(max / 1000) * 1000;
        var W = 680, H = 260, base = 218, top = 24, groupW = W / rows.length, bw = 26;
        var s = '<svg viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Bar chart of income versus spending, June to November 2026">';
        [0, 0.5, 1].forEach(function (f) {
          var y = base - (base - top) * f;
          s += '<line x1="34" x2="' + (W - 6) + '" y1="' + y + '" y2="' + y + '" stroke="currentColor" opacity="0.15"/>' +
            '<text x="30" y="' + (y + 4) + '" text-anchor="end" font-size="10.5" fill="currentColor" opacity="0.6">$' + Math.round(max * f / 1000) + "k</text>";
        });
        rows.forEach(function (r, i) {
          var gx = 44 + i * groupW;
          var ih = (r.income / max) * (base - top), sh = (r.spent / max) * (base - top);
          var live = r.m === state.month;
          s += '<rect x="' + gx + '" y="' + (base - ih) + '" width="' + bw + '" height="' + ih + '" rx="3" fill="var(--green)" opacity="' + (live ? "1" : "0.75") + '"/>' +
            '<rect x="' + (gx + bw + 5) + '" y="' + (base - sh) + '" width="' + bw + '" height="' + sh + '" rx="3" fill="var(--amber)" opacity="' + (live ? "1" : "0.75") + '"/>' +
            '<text x="' + (gx + bw + 2) + '" y="' + (base + 18) + '" text-anchor="middle" font-size="12" font-weight="' + (live ? "700" : "400") + '" fill="currentColor">' + r.label + "</text>" +
            '<text x="' + (gx + bw + 2) + '" y="' + (base + 34) + '" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.65">saved $' + (r.income - r.spent).toLocaleString("en-US") + "</text>";
        });
        s += "</svg>";
        $("trendBox").innerHTML = s;
      }
      function renderReport() {
        var rows = allMonths();
        $("reportRows").innerHTML = rows.map(function (r) {
          var saved = r.income - r.spent;
          var rate = r.income > 0 ? Math.round((saved / r.income) * 100) : 0;
          var cur = r.m === state.month ? ' style="font-weight:700"' : "";
          return "<tr" + cur + "><td>" + monthName(r.m) + "</td><td>" + money0(r.income) + "</td><td>" + money0(r.spent) + "</td><td>" + money0(saved) + "</td><td>" + rate + "%</td></tr>";
        }).join("");
        var top = monthTx(state.month).filter(function (t) { return t.amt < 0; })
          .sort(function (a, b) { return a.amt - b.amt; }).slice(0, 5);
        $("topTx").innerHTML = top.map(function (t) { return txRowHtml(t, false); }).join("");

        var t = totals(state.month);
        var r = ruleSplit(state.month);
        var grocery = t.byCat["groceries"] || 0, gBudget = catById("groceries").budget;
        var dining = t.byCat["dining"] || 0;
        var lines = [];
        lines.push("Housing takes " + money(t.byCat["housing"] || 0) + " — " + pct(t.byCat["housing"] || 0, t.income) + "% of take-home pay, inside the usual 30% guide for rent plus insurance.");
        lines.push("Groceries finished at " + money(grocery) + " against a " + money0(gBudget) + " limit. Four weekly shops plus one Costco run is the pattern that works; the mid-month Aldi top-up is what keeps the big shops smaller.");
        lines.push("Dining out was " + money(dining) + " across four meals, including the $88.20 anniversary dinner — planned treats, not drift.");
        lines.push("The household kept " + money(t.left) + " of " + money(t.income) + " this month (" + pct(t.left, t.income) + "%). " + money(t.byCat["savings"] || 0) + " of that already moved to savings on the 15th; the rest is the buffer that covers December's bills of " + money(BILLS.filter(function (b) { return !b.paid; }).reduce(function (s, b) { return s + b.amount; }, 0)) + ".");
        $("insights").innerHTML = lines.map(function (l) { return "<p>" + l + "</p>"; }).join("");
      }

      /* ================= CALCULATORS ================= */
      function num(id) { var v = parseFloat($(id).value); return isNaN(v) ? 0 : v; }
      function calcEmergency() {
        var monthly = num("efMonthly"), months = parseInt($("efMonths").value, 10), saved = num("efSaved");
        $("efMonthsLabel").textContent = months;
        var target = monthly * months, gap = target - saved;
        $("efOut").innerHTML = '<span class="hint">Target fund</span><b class="big num">' + money0(target) + "</b>" +
          (gap > 0
            ? "You have " + money0(saved) + " — <b>" + money0(gap) + " to go</b>. At November's pace of $800/month into savings, that's about <b>" + Math.ceil(gap / 800) + " months</b>."
            : "Fully funded — " + money0(saved) + " covers " + (monthly > 0 ? (saved / monthly).toFixed(1) : "—") + " months of essentials.");
      }
      function calcDebt() {
        var bal = num("dpBalance"), apr = num("dpApr") / 100 / 12, pay = num("dpPay");
        if (bal <= 0) { $("dpOut").innerHTML = "<b class=\"big\">No balance</b>Enter a balance above to see the payoff plan."; return; }
        if (pay <= bal * apr) {
          $("dpOut").innerHTML = '<b class="big" style="color:var(--red)">Payment too low</b>The monthly interest alone is ' + money(bal * apr) + " — the payment has to beat that before the balance starts to fall.";
          return;
        }
        var months = Math.ceil(-Math.log(1 - (bal * apr) / pay) / Math.log(1 + apr));
        if (apr === 0) months = Math.ceil(bal / pay);
        var totalPaid = pay * months, interest = totalPaid - bal;
        var d = new Date(2026, 10 + months, 1);
        var names = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        $("dpOut").innerHTML = '<span class="hint">Debt-free in</span><b class="big num">' + months + " months</b>" +
          "Clear by <b>" + names[d.getMonth()] + " " + d.getFullYear() + "</b> · total interest <b>" + money(interest) + "</b> · total paid " + money(totalPaid) + ".";
      }
      function calcGoal() {
        var target = num("sgTarget"), saved = num("sgSaved"), months = parseInt($("sgMonths").value, 10), apy = num("sgApy") / 100 / 12;
        $("sgMonthsLabel").textContent = months;
        var need = target - saved;
        if (need <= 0) { $("sgOut").innerHTML = "<b class=\"big\">Already there</b>The target is covered by what's saved."; return; }
        var pmt;
        if (apy > 0) { pmt = (target - saved * Math.pow(1 + apy, months)) * apy / (Math.pow(1 + apy, months) - 1); if (pmt < 0) pmt = 0; }
        else pmt = need / months;
        var d = new Date(2026, 10 + months, 1);
        var names = ["January","February","March","April","May","June","July","August","September","October","November","December"];
        $("sgOut").innerHTML = '<span class="hint">Save per month</span><b class="big num">' + money(pmt) + "</b>" +
          "Reaches " + money0(target) + " by <b>" + names[d.getMonth()] + " " + d.getFullYear() + "</b>. Without interest it would be " + money(need / months) + "/month — the 4.1% APY does a little of the work.";
      }
      function calcSplit() {
        var amt = num("spAmount"), a = num("spA"), b = num("spB"), tot = a + b;
        if (tot <= 0 || amt <= 0) { $("spOut").innerHTML = "Enter a bill amount and both incomes to see the fair split."; return; }
        var aShare = amt * (a / tot), bShare = amt - aShare;
        $("spOut").innerHTML = '<span class="hint">Income-proportional split</span>' +
          '<b class="big num">Alex ' + money(aShare) + " · Sam " + money(bShare) + "</b>" +
          "Alex earns " + Math.round((a / tot) * 100) + "% of household income, so pays " + Math.round((a / tot) * 100) + "% of the bill. A straight 50/50 split would be " + money(amt / 2) + " each.";
      }
      ["efMonthly", "efMonths", "efSaved"].forEach(function (id) { $(id).addEventListener("input", calcEmergency); });
      ["dpBalance", "dpApr", "dpPay"].forEach(function (id) { $(id).addEventListener("input", calcDebt); });
      ["sgTarget", "sgSaved", "sgMonths", "sgApy"].forEach(function (id) { $(id).addEventListener("input", calcGoal); });
      ["spAmount", "spA", "spB"].forEach(function (id) { $(id).addEventListener("input", calcSplit); });

      /* ================= FORMS ================= */
      $("addTxForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        var f = ev.target;
        var amt = parseFloat(f.amount.value);
        if (isNaN(amt) || amt <= 0) return;
        var type = f.type.value;
        var cat = type === "income" ? "income" : f.cat.value;
        TX.push({ id: ++state.txSeq, d: f.date.value || state.month + "-01", desc: f.desc.value.trim(), cat: cat, amt: type === "income" ? amt : -amt, acc: f.account.value });
        var newMonth = (f.date.value || "").slice(0, 7);
        if (["2026-09", "2026-10", "2026-11"].indexOf(newMonth) >= 0 && newMonth !== state.month) {
          state.month = newMonth;
          $("monthSel").value = newMonth;
        }
        f.reset();
        setDefaultDates();
        $("addTxMsg").textContent = "Added — budget, charts and report updated.";
        renderAll();
      });
      $("txType").addEventListener("change", function () {
        $("txCat").disabled = $("txType").value === "income";
      });
      ["txSearch", "txFilterCat", "txFilterType"].forEach(function (id) {
        $(id).addEventListener("input", renderTx);
        $(id).addEventListener("change", renderTx);
      });

      $("addCatForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        var f = ev.target;
        var id = "cat" + Date.now();
        var palette = ["#1e6b4f", "#c77d2a", "#2f5d7c", "#96506e", "#7a9e43", "#b0562f"];
        CATS.push({ id: id, name: f.name.value.trim(), budget: parseFloat(f.budget.value) || 0, kind: f.kind.value, color: palette[CATS.length % palette.length] });
        f.reset();
        $("addCatMsg").textContent = "Category added — it now appears in the plan and the transaction form.";
        fillCatSelects();
        renderAll();
      });

      $("addBillForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        var f = ev.target;
        BILLS.push({ name: f.name.value.trim(), amount: parseFloat(f.amount.value) || 0, due: f.due.value, note: (f.note.value.trim() || "—") + " · " + f.freq.value, paid: false });
        f.reset();
        setDefaultDates();
        $("addBillMsg").textContent = "Bill added to the list above.";
        renderAll();
      });

      $("addGoalForm").addEventListener("submit", function (ev) {
        ev.preventDefault();
        var f = ev.target;
        GOALS.push({ name: f.name.value.trim(), target: parseFloat(f.target.value) || 0, saved: parseFloat(f.saved.value) || 0, deadline: f.deadline.value || "2027-06", account: f.account.value });
        f.reset();
        $("addGoalMsg").textContent = "Goal added — find it at the top of the list.";
        renderGoals();
      });

      /* ================= EXPORT ================= */
      $("csvBtn").addEventListener("click", function () {
        var rows = [["Date", "Description", "Category", "Account", "Amount"]];
        monthTx(state.month).slice().sort(function (a, b) { return a.d.localeCompare(b.d); }).forEach(function (t) {
          rows.push([t.d, t.desc, catById(t.cat).name, t.acc, t.amt.toFixed(2)]);
        });
        var csv = rows.map(function (r) {
          return r.map(function (c) { return '"' + String(c).replace(/"/g, '""') + '"'; }).join(",");
        }).join("\n");
        var blob = new Blob([csv], { type: "text/csv" });
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = "miller-budget-" + state.month + ".csv";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
        $("reportMsg").textContent = "CSV downloaded for " + monthName(state.month) + ".";
      });
      $("copyBtn").addEventListener("click", function () {
        var t = totals(state.month);
        var text = "Miller household — " + monthName(state.month) + "\nIncome: " + money(t.income) + "\nSpent: " + money(t.spent) +
          "\nLeft over: " + money(t.left) + "\nMoved to savings: " + money(t.byCat["savings"] || 0) +
          "\nBills still to pay: " + money(BILLS.filter(function (b) { return !b.paid; }).reduce(function (s, b) { return s + b.amount; }, 0));
        function done() { $("reportMsg").textContent = "Summary copied — paste it anywhere."; }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallback(); });
        } else fallback();
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand("copy"); done(); } catch (e) { $("reportMsg").textContent = text; }
          document.body.removeChild(ta);
        }
      });

      /* ================= MONTH SWITCH ================= */
      $("monthSel").addEventListener("change", function () {
        state.month = $("monthSel").value;
        renderAll();
      });
      function setDefaultDates() {
        $("txDate").value = state.month + "-15";
        $("txDate").min = "2026-09-01"; $("txDate").max = "2026-11-30";
        $("billDue").value = "2026-12-10";
      }

      /* ================= RENDER ALL ================= */
      function renderAll() {
        renderKpis(); renderDonut(); renderRule(); renderHealth(); renderMini();
        renderCats(); renderTx(); renderBills(); renderGoals(); renderTrend(); renderReport();
      }
      fillCatSelects();
      setDefaultDates();
      renderAll();
      calcEmergency(); calcDebt(); calcGoal(); calcSplit();
    