/* Pc Hero – ווידג'ט צ'אט. מוסיפים לאתר שורה אחת: <script src="/chat-widget.js" defer></script> */
(function () {
  "use strict";

  var ENDPOINT = "/.netlify/functions/chat";
  var FORM_NAME = "lead";
  var history = [];
  var busy = false;
  var leadSent = false;

  var css = [
    ":host,.pch{all:initial}",
    ".pch{--pch-accent:#FFC21A;--pch-accent-ink:#14213D;--pch-head:#14213D;--pch-head-ink:#fff;--pch-bg:#fff;--pch-ink:#14213D;--pch-soft:#F4F6FA;--pch-line:#D5DBE8;--pch-focus:#14213D;",
    "font-family:Assistant,system-ui,-apple-system,'Segoe UI',Arial,sans-serif;direction:rtl;color:var(--pch-ink);}",
    "@media (prefers-color-scheme:dark){.pch{--pch-bg:#141a2b;--pch-ink:#eef1f8;--pch-soft:#1f2842;--pch-line:#2f3a5c;--pch-accent:#5b8cff;--pch-accent-ink:#0b1020}}",
    ".pch *{box-sizing:border-box;font-family:inherit}",
    ".pch-fab{position:fixed;inset-inline-start:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:10;",
    "display:flex;align-items:center;gap:8px;padding:12px 18px;border:0;border-radius:999px;cursor:pointer;",
    "background:var(--pch-accent);color:var(--pch-accent-ink);font-size:16px;font-weight:600;box-shadow:0 6px 20px rgba(0,0,0,.25)}",
    ".pch-panel{position:fixed;inset-inline-start:16px;bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:30;",
    "width:min(380px,calc(100vw - 32px));height:min(560px,calc(100dvh - 32px - env(safe-area-inset-bottom,0px)));",
    "display:none;flex-direction:column;background:var(--pch-bg);border:1px solid var(--pch-line);border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.3)}",
    ".pch-panel.open{display:flex}",
    ".pch-head{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:var(--pch-head);color:var(--pch-head-ink);border-bottom:3px solid var(--pch-accent)}",
    ".pch-title{font-size:16px;font-weight:700}",
    ".pch-sub{font-size:12px;opacity:.85}",
    ".pch-x{background:transparent;border:0;color:inherit;font-size:22px;line-height:1;cursor:pointer;padding:4px 8px;border-radius:8px}",
    ".pch-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;background:var(--pch-bg)}",
    ".pch-msg{max-width:86%;padding:9px 12px;border-radius:14px;font-size:15px;line-height:1.5;white-space:pre-wrap;word-wrap:break-word}",
    ".pch-msg.bot{align-self:flex-start;background:var(--pch-soft);border-end-start-radius:4px}",
    ".pch-msg.me{align-self:flex-end;background:var(--pch-accent);color:var(--pch-accent-ink);border-end-end-radius:4px}",
    ".pch-note{font-size:12px;opacity:.7;text-align:center;padding:0 8px}",
    ".pch-form{display:flex;gap:8px;padding:10px;border-top:1px solid var(--pch-line);background:var(--pch-bg)}",
    ".pch-in{flex:1;min-width:0;padding:10px 12px;border:1px solid var(--pch-line);border-radius:10px;font-size:16px;background:var(--pch-bg);color:var(--pch-ink)}",
    ".pch-send{padding:0 16px;border:0;border-radius:10px;background:var(--pch-accent);color:var(--pch-accent-ink);font-size:15px;font-weight:600;cursor:pointer}",
    ".pch-send:disabled{opacity:.5;cursor:default}",
    ".pch button:focus-visible,.pch input:focus-visible{outline:3px solid var(--pch-focus);outline-offset:2px}",
    "@media (prefers-reduced-motion:no-preference){.pch-panel.open{animation:pchin .18s ease-out}}",
    "@keyframes pchin{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"
  ].join("");

  var host = document.createElement("div");
  host.className = "pch";
  var shadow = host.attachShadow ? host.attachShadow({ mode: "open" }) : host;
  var style = document.createElement("style");
  style.textContent = css.replace(/:host,\.pch\{all:initial\}/, "");
  shadow.appendChild(style);

  var root = document.createElement("div");
  root.className = "pch";
  root.innerHTML =
    '<button class="pch-fab" type="button" aria-haspopup="dialog" aria-expanded="false">💬 דברו עם ה-Hero</button>' +
    '<section class="pch-panel" role="dialog" aria-label="צ׳אט Pc Hero">' +
    '<div class="pch-head"><div><div class="pch-title">Pc Hero</div><div class="pch-sub">עוזר דיגיטלי (בינה מלאכותית)</div></div>' +
    '<button class="pch-x" type="button" aria-label="סגירת הצ׳אט">×</button></div>' +
    '<div class="pch-log" role="log" aria-live="polite"></div>' +
    '<form class="pch-form"><input class="pch-in" type="text" maxlength="1000" placeholder="מה קרה למחשב?" aria-label="הודעה" autocomplete="off">' +
    '<button class="pch-send" type="submit">שליחה</button></form></section>';
  shadow.appendChild(root);

  var fab = root.querySelector(".pch-fab");
  var panel = root.querySelector(".pch-panel");
  var closeBtn = root.querySelector(".pch-x");
  var log = root.querySelector(".pch-log");
  var form = root.querySelector(".pch-form");
  var input = root.querySelector(".pch-in");
  var sendBtn = root.querySelector(".pch-send");

  function add(role, text, cls) {
    var d = document.createElement("div");
    d.className = cls || "pch-msg " + (role === "user" ? "me" : "bot");
    d.textContent = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function open() {
    panel.classList.add("open");
    fab.style.display = "none";
    fab.setAttribute("aria-expanded", "true");
    if (!log.children.length) {
      add("bot", "היי, אני העוזר הדיגיטלי של Pc Hero. ספרו לי מה קורה עם המחשב או הטלפון, ואעזור לכם להבין מה אפשר לעשות.");
      add("bot", "אני בינה מלאכותית ולא איש מקצוע. אל תכתבו כאן סיסמאות או פרטי אשראי.", "pch-note");
    }
    setTimeout(function () { input.focus(); }, 0);
  }
  function close() {
    panel.classList.remove("open");
    fab.style.display = "";
    fab.setAttribute("aria-expanded", "false");
    fab.focus();
  }
  fab.addEventListener("click", open);
  closeBtn.addEventListener("click", close);
  panel.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });

  var LEAD_RE = /\[\[LEAD\]\]([\s\S]*?)\[\[\/LEAD\]\]/;

  function submitLead(lead) {
    if (leadSent) return;
    leadSent = true;
    var params = new URLSearchParams();
    params.append("form-name", FORM_NAME);
    ["name", "phone", "device", "issue", "suggested_service", "urgency"].forEach(function (k) {
      params.append(k, String(lead[k] || "").slice(0, 500));
    });
    params.append("source", "chat");
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString()
    }).catch(function () { leadSent = false; });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text || busy) return;
    input.value = "";
    add("user", text);
    history.push({ role: "user", content: text });
    busy = true; sendBtn.disabled = true;
    var wait = add("bot", "…");

    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history })
    })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (data) {
        var reply = data.reply || "";
        var m = reply.match(LEAD_RE);
        if (m) {
          try { submitLead(JSON.parse(m[1])); } catch (err) { /* פורמט לא תקין – מתעלמים */ }
          reply = reply.replace(LEAD_RE, "").trim();
        }
        history.push({ role: "assistant", content: reply || "…" });
        wait.textContent = reply || "קיבלתי.";
      })
      .catch(function () {
        history.pop();
        wait.textContent = "משהו השתבש. אפשר לפנות אלינו ישירות בוואטסאפ או בטלפון 054-3900472.";
      })
      .then(function () {
        busy = false; sendBtn.disabled = false; log.scrollTop = log.scrollHeight; input.focus();
      });
  });

  function mount() { document.body.appendChild(host); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);
})();
