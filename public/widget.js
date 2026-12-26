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
  header{background:linear-gradient(130deg,var(--c),#0f2b21)}
  .av{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;background:#fff2;margin-right:6px}
  .box{animation:in .25s ease-out}.m{animation:in .2s ease-out}
  .launch,.chips button,.send,.tool{transition:transform .15s,background .15s}
  .launch:hover,.send:hover,.tool:hover{transform:translateY(-2px)}
  .chips button:hover,.chips a:hover{background:var(--soft)}
  .chips{flex-wrap:nowrap;overflow-x:auto}.chips>*{white-space:nowrap}
  .tool{font-size:18px;padding:0 2px}
  .file{padding:6px 14px;font-size:12.5px;background:var(--soft)}
  .wait{animation:pulse 1s infinite alternate}
  @keyframes in{from{opacity:0;transform:translateY(10px)}}
  @keyframes pulse{to{opacity:.4}}
  @media(max-width:480px){.box,.box.big{inset:0;width:100%;height:100dvh;border-radius:0}[data-a="big"]{display:none}}
  @media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
  header{flex-wrap:nowrap;padding:12px}header b{min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
  .large .m{font-size:17.5px}
  textarea{font-size:16px}
  .acts{display:flex;gap:14px}
  </style><div class="wrap">
  <div class="box" role="dialog" aria-label="Chat" hidden>
  <header><span class="av">✦</span><b></b><button data-a="new" title="New chat">↻</button><button data-a="save" title="Download chat">⤓</button><button data-a="font" title="Text size">A+</button><button data-a="theme" title="Light or dark">◐</button><!----><button data-a="big">Expand</button><button data-a="close" aria-label="Close">✕</button></header>
  <div class="log" aria-live="polite"></div><div class="chips"></div>
  <div class="file" hidden></div><form><input type="file" accept="image/png,image/jpeg,image/webp,application/pdf,text/plain" hidden><button type="button" class="tool clip" title="Attach image, PDF or text (max 3 MB)">📎</button><button type="button" class="tool mic" title="Speak" hidden>🎤</button><textarea rows="1" maxlength="1000" placeholder="Type your question" aria-label="Message"></textarea><button class="send">Send</button><button type="button" class="send stop" hidden>Stop</button></form>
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
  let last = "", abort;
  const copyButton = (text) => {
    const row = log.appendChild(document.createElement("div"));
    row.className = "acts";
    const b = row.appendChild(document.createElement("button"));
    b.className = "copy";
    b.textContent = "Copy";
    b.onclick = () => navigator.clipboard.writeText(text).then(() => { b.textContent = "Copied"; });
    const again = row.appendChild(document.createElement("button"));
    again.className = "copy";
    again.textContent = "Ask again";
    again.onclick = () => ask(last || saved.log.filter((m) => m.u).at(-1)?.t.split(" 📎 ")[0]);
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
  let file = null;
  const picker = $("input[type=file]"), chip = $(".file");
  const clearFile = () => { file = null; picker.value = ""; chip.hidden = true; };
  $(".clip").onclick = () => picker.click();
  chip.onclick = clearFile;
  picker.onchange = () => {
    const f = picker.files[0];
    if (!f) return;
    clearFile();
    chip.hidden = false;
    if (f.size > 3e6) { chip.textContent = "File is over 3 MB. Choose a smaller one."; return; }
    const reader = new FileReader();
    reader.onload = () => {
      file = { name: f.name, type: f.type, data: reader.result.split(",")[1] };
      chip.textContent = f.name + " (tap to remove). Don’t upload private documents.";
    };
    reader.readAsDataURL(f);
  };
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (Speech) {
    const mic = $(".mic");
    mic.hidden = false;
    mic.onclick = () => {
      const s = new Speech();
      s.lang = navigator.language;
      s.onresult = (e) => { input.value = e.results[0][0].transcript; input.focus(); };
      s.start();
    };
  }
  const ask = async (message) => {
    if (!message || send.disabled) return;
    last = message;
    abort = new AbortController();
    let text = "";
    send.hidden = true;
    $(".stop").hidden = false;
    const attached = file;
    clearFile();
    const shown = attached ? message + " 📎 " + attached.name : message;
    send.disabled = true;
    const newChat = $('[data-a="new"]');
    newChat.disabled = true;
    add(shown, true);
    const reply = add("Typing…");
    reply.classList.add("wait");
    try {
      const r = await fetch(api, { method: "POST", signal: abort.signal, headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chatbotId: id, conversationId: saved.id, message, file: attached }) });
      if (!r.ok) throw new Error(await r.text());
      saved.id = r.headers.get("X-Conversation-Id");
      const reader = r.body.getReader(), dec = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        reply.classList.remove("wait");
        reply.textContent = text += dec.decode(value, { stream: true });
        scroll();
      }
      saved.log.push({ t: shown, u: true }, { t: text });
      save();
      copyButton(text);
    } catch (err) {
      reply.classList.remove("wait");
      reply.textContent = err.message || "Could not send. Please try again.";
      input.value = message;
      if (err.name === "AbortError") {
        reply.textContent = text || "Stopped.";
        input.value = "";
        if (text) { saved.log.push({ t: shown, u: true }, { t: text }); save(); }
      }
    }
    send.hidden = false;
    $(".stop").hidden = true;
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
    if (contact.startsWith("#")) { a.textContent = "Get a quote"; a.onclick = () => { box.hidden = true; }; }
    else { a.target = "_blank"; a.rel = "noopener"; }
  }
  $(".stop").onclick = () => abort?.abort();
  const toggle = () => { box.hidden = !box.hidden; if (!box.hidden) { scroll(); input.focus(); } };
  $(".launch").onclick = toggle;
  const actions = {
    new: () => { saved = { log: [] }; save(); render(); },
    theme: () => $(".wrap").classList.toggle("dark"),
    big: () => { $('[data-a="big"]').textContent = box.classList.toggle("big") ? "Shrink" : "Expand"; },
    close: toggle,
    font: () => $(".wrap").classList.toggle("large"),
    save: () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([saved.log.map((m) => (m.u ? "You: " : cfg.name + ": ") + m.t).join("\n\n")], { type: "text/plain" }));
      a.download = "chat.txt";
      a.click();
      URL.revokeObjectURL(a.href);
    },
  };
  root.querySelectorAll("[data-a]").forEach((b) => { b.onclick = actions[b.dataset.a]; });
  box.onkeydown = (e) => { if (e.key === "Escape") toggle(); };
  const submit = () => {
    if (send.disabled) return;
    const message = input.value.trim() || (file ? "Please explain this file." : "");
    input.value = "";
    ask(message);
  };
  $("form").onsubmit = (e) => { e.preventDefault(); submit(); };
  input.onkeydown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); submit(); }
  };
  render();
})();
