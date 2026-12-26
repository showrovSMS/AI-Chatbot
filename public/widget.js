(async () => {
  const script = document.currentScript;
  const id = script.dataset.chatbotId;
  const api = new URL("/api/widget/chat", script.src).href;
  const res = await fetch(api + "?id=" + encodeURIComponent(id)).catch(() => null);
  if (!res || !res.ok) return;
  const cfg = await res.json();
  const host = document.body.appendChild(document.createElement("div"));
  const root = host.attachShadow({ mode: "open" });
  root.innerHTML = `<style>
  *{box-sizing:border-box;font:15px/1.5 system-ui,sans-serif}
  button{cursor:pointer;border:0;background:var(--c);color:#fff;padding:10px 16px;border-radius:8px}
  .open{position:fixed;right:16px;bottom:16px;z-index:2147483647}
  .box{position:fixed;right:16px;bottom:72px;width:min(370px,calc(100vw - 32px));height:min(540px,calc(100dvh - 96px));display:flex;flex-direction:column;background:#fff;color:#17201c;border:1px solid #d5ddd8;border-radius:12px;z-index:2147483647}
  [hidden]{display:none}
  header{padding:12px 16px;background:var(--c);color:#fff;border-radius:11px 11px 0 0}
  .log{flex:1;overflow:auto;padding:12px}
  .m{white-space:pre-wrap;padding:8px 12px;border-radius:10px;background:#eef2f0;margin:0 32px 8px 0}
  .u{background:var(--c);color:#fff;margin:0 0 8px 32px}
  form{display:flex;gap:8px;padding:8px}
  input{flex:1;min-width:0;padding:8px;border:1px solid #d5ddd8;border-radius:8px}
  </style>
  <div class="box" hidden><header></header><div class="log" aria-live="polite"></div>
  <form><input maxlength="1000" placeholder="Type a question" aria-label="Message"><button>Send</button></form></div>
  <button class="open">Chat</button>`;
  const $ = (s) => root.querySelector(s);
  host.style.setProperty("--c", cfg.color);
  $("header").textContent = cfg.name;
  const add = (text, user) => {
    const el = $(".log").appendChild(document.createElement("div"));
    el.className = user ? "m u" : "m";
    el.textContent = text;
    $(".log").scrollTop = 1e9;
    return el;
  };
  const key = "chat:" + id;
  let saved = { log: [] };
  try { saved = JSON.parse(localStorage.getItem(key)) || saved; } catch {}
  add(cfg.welcome);
  saved.log.forEach((m) => add(m.t, m.u));
  $(".open").onclick = () => { $(".box").hidden = !$(".box").hidden; };
  $("form").onsubmit = async (e) => {
    e.preventDefault();
    const input = $("input"), send = $("form button");
    const message = input.value.trim();
    if (!message || send.disabled) return;
    input.value = "";
    send.disabled = true;
    add(message, true);
    const reply = add("Typing…");
    try {
      const r = await fetch(api, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatbotId: id, conversationId: saved.id, message }) });
      if (!r.ok) throw new Error(await r.text());
      saved.id = r.headers.get("X-Conversation-Id");
      const reader = r.body.getReader(), dec = new TextDecoder();
      let text = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply.textContent = text += dec.decode(value, { stream: true });
        $(".log").scrollTop = 1e9;
      }
      saved.log.push({ t: message, u: true }, { t: text });
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch {}
    } catch (err) {
      reply.textContent = err.message || "Could not send. Please try again.";
    }
    send.disabled = false;
  };
})();
