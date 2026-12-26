(async () => {
  const script = document.currentScript;
  const { chatbotId: id, contact, position } = script.dataset;
  const api = new URL("/api/widget/chat", script.src).href;
  const res = await fetch(api + "?id=" + encodeURIComponent(id)).catch(() => null);
  if (!res || !res.ok) return;
  const cfg = await res.json();
  const host = document.body.appendChild(document.createElement("div"));
  const root = host.attachShadow({ mode: "open" });
  const side = position === "left" ? "left" : "right";
  root.innerHTML = `<style>
  *{box-sizing:border-box;margin:0;font:14.5px/1.55 system-ui,sans-serif}
  [hidden]{display:none!important}
  button,a{cursor:pointer;border:0;background:none;color:inherit;text-decoration:none}
  :focus-visible{outline:2px solid var(--c);outline-offset:2px}
  .wrap{--bg:#fff;--fg:#14201b;--soft:#f0f4f2;--line:#dfe7e3;color:var(--fg)}
  .wrap.dark{--bg:#14201b;--fg:#eef4f1;--soft:#22322b;--line:#31443b}
  .launch{position:fixed;${side}:20px;bottom:20px;z-index:2147483647;background:var(--c);color:#fff;padding:14px 22px;border-radius:40px;font-weight:600;box-shadow:0 8px 24px #0004}
  .box{position:fixed;${side}:20px;bottom:84px;width:min(390px,calc(100vw - 24px));height:min(620px,calc(100dvh - 108px));display:flex;flex-direction:column;background:var(--bg);border:1px solid var(--line);border-radius:20px;overflow:hidden;z-index:2147483647;box-shadow:0 20px 60px #0003}
  .box.big{width:min(640px,calc(100vw - 24px));height:calc(100dvh - 108px)}
  header{display:flex;align-items:center;gap:4px;padding:14px;background:var(--c);color:#fff}
  header b{flex:1;font-weight:650}
  header button{padding:4px 8px;border-radius:8px;font-size:12.5px}
  header button:hover{background:#fff2}
  .log{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px}
  .m{white-space:pre-wrap;overflow-wrap:anywhere;padding:10px 14px;border-radius:16px 16px 16px 4px;background:var(--soft);align-self:flex-start;max-width:86%}
  .u{background:var(--c);color:#fff;align-self:flex-end;border-radius:16px 16px 4px 16px}
  .copy{align-self:flex-start;margin-top:-6px;font-size:12px;opacity:.65}
  .chips{display:flex;flex-wrap:wrap;gap:6px;padding:0 14px 10px}
  .chips button,.chips a{border:1px solid var(--line);border-radius:20px;padding:6px 12px;font-size:13px}
  form{display:flex;gap:8px;padding:12px;border-top:1px solid var(--line)}
  textarea{flex:1;min-width:0;resize:none;padding:9px 14px;border:1px solid var(--line);border-radius:14px;background:var(--bg);color:var(--fg)}
  .send{background:var(--c);color:#fff;border-radius:14px;padding:0 16px;font-weight:600}
  .send:disabled{opacity:.5}
  </style><div class="wrap">
  <div class="box" role="dialog" aria-label="Chat" hidden>
  <header><b></b><button data-a="new">New chat</button><button data-a="theme">Theme</button><button data-a="big">Expand</button><button data-a="close" aria-label="Close">✕</button></header>
  <div class="log" aria-live="polite"></div><div class="chips"></div>
  <form><textarea rows="1" maxlength="1000" placeholder="Type your question" aria-label="Message"></textarea><button class="send">Send</button></form>
  </div><button class="launch">Chat with us</button></div>`;
  const $ = (s) => root.querySelector(s);
  host.style.setProperty("--c", cfg.color);
  $("header b").textContent = cfg.name;
  const log = $(".log"), box = $(".box"), input = $("textarea"), send = $(".send");
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const add = (text, user) => {
    const el = log.appendChild(document.createElement("div"));
    el.className = user ? "m u" : "m";
    el.textContent = text;
    scroll();
    return el;
  };
  const copyButton = (text) => {
    const b = log.appendChild(document.createElement("button"));
    b.className = "copy";
    b.textContent = "Copy";
    b.onclick = () => navigator.clipboard.writeText(text).then(() => { b.textContent = "Copied"; });
    scroll();
  };
  const key = "chat:" + id;
  let saved = { log: [] };
  try { saved = JSON.parse(localStorage.getItem(key)) || saved; } catch {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch {} };
  const render = () => {
    log.textContent = "";
    add(cfg.welcome);
    saved.log.forEach((m) => { add(m.t, m.u); if (!m.u) copyButton(m.t); });
  };
  const ask = async (message) => {
    if (!message || send.disabled) return;
    send.disabled = true;
    const newChat = $('[data-a="new"]');
    newChat.disabled = true;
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
        scroll();
      }
      saved.log.push({ t: message, u: true }, { t: text });
      save();
      copyButton(text);
    } catch (err) {
      reply.textContent = err.message || "Could not send. Please try again.";
      input.value = message;
    }
    send.disabled = newChat.disabled = false;
  };
  ["What services do you offer?", "Pricing", "Project timeline", "আপনাদের সার্ভিস কী কী?"].forEach((q) => {
    const b = $(".chips").appendChild(document.createElement("button"));
    b.textContent = q;
    b.onclick = () => ask(q);
  });
  if (contact) {
    const a = $(".chips").appendChild(document.createElement("a"));
    a.textContent = "Talk to a person";
    a.href = contact;
    a.target = "_blank";
    a.rel = "noopener";
  }
  const toggle = () => { box.hidden = !box.hidden; if (!box.hidden) { scroll(); input.focus(); } };
  $(".launch").onclick = toggle;
  const actions = {
    new: () => { saved = { log: [] }; save(); render(); },
    theme: () => $(".wrap").classList.toggle("dark"),
    big: () => { $('[data-a="big"]').textContent = box.classList.toggle("big") ? "Shrink" : "Expand"; },
    close: toggle,
  };
  root.querySelectorAll("[data-a]").forEach((b) => { b.onclick = actions[b.dataset.a]; });
  box.onkeydown = (e) => { if (e.key === "Escape") toggle(); };
  const submit = () => {
    if (send.disabled) return;
    const message = input.value.trim();
    input.value = "";
    ask(message);
  };
  $("form").onsubmit = (e) => { e.preventDefault(); submit(); };
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); }
  };
  render();
})();
