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
  .wrap{--bg:#0b0d1c;--fg:#e8eaf6;--soft:#ffffff12;--line:#ffffff1f}
  .wrap.dark{--bg:#fff;--fg:#14172b;--soft:#f0f1fa;--line:#e1e3f0}
  .box{background:color-mix(in srgb,var(--bg) 92%,transparent);backdrop-filter:blur(22px)}
  header{background:linear-gradient(120deg,#1b1f4b,var(--c))}
  .av,.ball{background:radial-gradient(circle at 30% 30%,#8be9ff,#5b5bf0 50%,#2b1668)}
  header b::after{content:"● online";display:block;font-size:11px;font-weight:400;color:#86efac}
  .hello{text-align:center;animation:in .4s}.ball{width:76px;height:76px;border-radius:50%;margin:6px auto 12px;box-shadow:0 0 36px #5b5bf088;animation:bob 3s ease-in-out infinite}
  [data-s="thinking"] .av{animation:pulse .5s infinite alternate}
  .hello h2{font-size:17px;font-weight:600;margin-bottom:14px}
  .cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .cards button{text-align:left;padding:12px;border:1px solid var(--line);border-radius:14px;background:var(--soft);transition:transform .2s}
  .cards button:hover{transform:translateY(-3px);border-color:var(--c)}
  .m strong{font-weight:700}.m code{font-family:monospace}.m a{text-decoration:underline}
  @keyframes bob{50%{transform:translateY(-8px)}}
  @media(max-width:480px){form{padding-bottom:calc(12px + env(safe-area-inset-bottom))}header{padding-top:calc(12px + env(safe-area-inset-top))}}
  .log,textarea{scrollbar-width:thin;scrollbar-color:#8b7cf666 transparent}
  .chips{scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
  @supports selector(::-webkit-scrollbar){
    .log,textarea{scrollbar-width:auto;scrollbar-color:auto}
    .log::-webkit-scrollbar,textarea::-webkit-scrollbar{width:5px}
    .log::-webkit-scrollbar-track,textarea::-webkit-scrollbar-track{background:transparent}
    .log::-webkit-scrollbar-thumb,textarea::-webkit-scrollbar-thumb{background:linear-gradient(#8be9ff88,#8b5cf688);border-radius:10px}
    .log::-webkit-scrollbar-thumb:hover{background:linear-gradient(#8be9ff,#8b5cf6)}
  }
  @media(max-width:480px){.box:not([hidden])~.launch{display:none}}
  .rec{margin:0 12px 8px;padding:14px;border:1px solid var(--line);border-radius:18px;background:var(--soft);text-align:center;animation:in .25s}
  .rec .dot{display:grid;place-items:center;width:54px;height:54px;margin:0 auto 8px;border-radius:50%;background:#ef4444;font-size:22px;animation:ring 1.3s infinite}
  .rec.off .dot{animation:none;background:#64748b}
  .rec p{margin:6px 0 10px;max-height:70px;overflow:auto;min-height:22px}
  .rec button{margin:0 4px;padding:6px 14px;border:1px solid var(--line);border-radius:20px}
  .rec button.on{background:var(--c);color:#fff}
  @keyframes ring{0%{box-shadow:0 0 0 0 #ef4444aa}100%{box-shadow:0 0 0 18px #ef444400}}
  </style><div class="wrap">
  <div class="box" role="dialog" aria-label="Chat" hidden>
  <header><span class="av">✦</span><b></b><button data-a="new" title="New chat">↻</button><button data-a="save" title="Download chat">⤓</button><button data-a="font" title="Text size">A+</button><button data-a="theme" title="Light or dark">◐</button><!----><button data-a="big">Expand</button><button data-a="close" aria-label="Close">✕</button></header>
  <div class="log" aria-live="polite"></div><div class="chips"></div>
  <div class="file" hidden></div><form><input type="file" accept="image/png,image/jpeg,image/webp,application/pdf,text/plain" hidden><button type="button" class="tool clip" title="Attach image, PDF or text (max 3 MB)">📎</button><button type="button" class="tool mic" title="Speak" hidden>🎤</button><textarea rows="1" maxlength="1000" placeholder="Type your question" aria-label="Message"></textarea><button class="send">Send</button><button type="button" class="send stop" hidden>Stop</button></form>
  </div><button class="launch">Chat with us</button></div>`;
  const $ = (s) => root.querySelector(s);
  host.style.setProperty("--c", script.dataset.accent || cfg.color);
  host.setAttribute("data-lenis-prevent", "");
  const set = (s) => { $(".wrap").dataset.s = s; window.dispatchEvent(new CustomEvent("nova:state", { detail: s })); };
  const md = (el, text) => {
    el.textContent = "";
    text.replace(/^#+ /gm, "").replace(/^\s*[-*] /gm, "• ").split(/(\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)\]]+)/).forEach((p) => {
      const tag = p.startsWith("**") ? "strong" : p.startsWith("`") ? "code" : /^https?:/.test(p) ? "a" : "";
      if (!tag) return el.append(p);
      const n = document.createElement(tag);
      n.textContent = tag === "strong" ? p.slice(2, -2) : tag === "code" ? p.slice(1, -1) : p;
      if (tag === "a") { n.href = p; n.target = "_blank"; n.rel = "noopener"; }
      el.append(n);
    });
  };
  $("header b").textContent = cfg.name;
  const log = $(".log"), box = $(".box"), input = $("textarea"), send = $(".send");
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const add = (text, user) => {
    const el = log.appendChild(document.createElement("div"));
    el.className = user ? "m u" : "m";
    if (user) el.textContent = text; else md(el, text);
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
    if (window.speechSynthesis) {
      const say = row.appendChild(document.createElement("button"));
      say.className = "copy";
      say.textContent = "Listen";
      say.onclick = () => speechSynthesis.speaking ? speechSynthesis.cancel() : speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
    scroll();
  };
  const key = "chat:" + id;
  let saved = { log: [] };
  try { saved = JSON.parse(localStorage.getItem(key)) || saved; } catch {}
  const save = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch {} };
  const render = () => {
    log.textContent = "";
    if (!saved.log.length) {
      const hello = log.appendChild(document.createElement("div"));
      hello.className = "hello";
      hello.innerHTML = '<div class="ball"></div><h2></h2><div class="cards"></div>';
      hello.querySelector("h2").textContent = cfg.welcome;
      ["What services do you offer?", "What are your prices?", "How does your service work?", "Can I speak to a human?"].forEach((q) => {
        const b = hello.querySelector(".cards").appendChild(document.createElement("button"));
        b.textContent = q;
        b.onclick = () => ask(q);
      });
    }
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
  let stopVoice = () => {};
  if (Speech) {
    const mic = $(".mic"), panel = box.insertBefore(document.createElement("div"), chip);
    panel.className = "rec";
    panel.hidden = true;
    panel.innerHTML = '<div class="dot">🎤</div><b role="status"></b><p></p><div><button type="button" data-l="bn-BD">বাংলা</button><button type="button" data-l="en-US">English</button><button type="button" class="done">Done</button></div>';
    const status = panel.querySelector("b"), heard = panel.querySelector("p");
    let lang = "bn-BD", rec = null, before = "";
    try { lang = localStorage.getItem("chat:voice") || lang; } catch {}
    const stop = () => {
      if (panel.hidden && !rec) return;
      if (rec) { rec.onresult = rec.onerror = rec.onend = null; rec.abort(); rec = null; }
      panel.hidden = true;
      set("idle");
    };
    stopVoice = stop;
    const start = () => {
      stop();
      before = input.value.trim();
      panel.hidden = false;
      panel.classList.remove("off");
      status.textContent = lang === "bn-BD" ? "শুনছি… বাংলায় বলুন" : "Listening… speak in English";
      heard.textContent = "";
      panel.querySelectorAll("[data-l]").forEach((b) => b.classList.toggle("on", b.dataset.l === lang));
      rec = new Speech();
      rec.lang = lang;
      rec.interimResults = true;
      rec.continuous = true;
      rec.onresult = (e) => {
        const text = Array.from(e.results, (r) => r[0].transcript).join(" ").trim();
        heard.textContent = text;
        input.value = [before, text].filter(Boolean).join(" ").slice(0, 1000);
      };
      rec.onerror = (e) => {
        status.textContent = e.error === "not-allowed" ? "Allow microphone access in your browser."
          : e.error === "language-not-supported" ? "This browser does not support this language."
          : "Could not hear you. Choose a language to try again.";
      };
      rec.onend = () => { panel.classList.add("off"); set("idle"); };
      set("listening");
      rec.start();
    };
    mic.hidden = false;
    mic.onclick = () => (panel.hidden ? start() : stop());
    panel.querySelectorAll("[data-l]").forEach((b) => {
      b.onclick = () => {
        lang = b.dataset.l;
        try { localStorage.setItem("chat:voice", lang); } catch {}
        start();
      };
    });
    panel.querySelector(".done").onclick = () => { stop(); input.focus(); };
  }
  const ask = async (message) => {
    if (!message || send.disabled) return;
    last = message;
    $(".hello")?.remove();
    set("thinking");
    abort = new AbortController();
    let text = "";
    send.hidden = true;
    $(".stop").hidden = false;
    stopVoice();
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
        set("responding");
        md(reply, text += dec.decode(value, { stream: true }));
        scroll();
      }
      saved.log.push({ t: shown, u: true }, { t: text });
      save();
      copyButton(text);
      set("idle");
    } catch (err) {
      reply.classList.remove("wait");
      reply.textContent = err.message || "Could not send. Please try again.";
      input.value = message;
      set(err.name === "AbortError" ? "idle" : "error");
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
  ["Pricing", "Project timeline", "আপনাদের সার্ভিস কী কী?"].forEach((q) => {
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
  const toggle = () => { stopVoice(); box.hidden = !box.hidden; if (!box.hidden) { scroll(); input.focus(); } };
  $(".launch").onclick = toggle;
  window.addEventListener("nova:open", () => { if (box.hidden) toggle(); });
  const actions = {
    new: () => {
      const b = $('[data-a="new"]');
      if (saved.log.length && b.textContent !== "Clear?") { b.textContent = "Clear?"; setTimeout(() => { b.textContent = "↻"; }, 3000); return; }
      b.textContent = "↻"; saved = { log: [] }; save(); render(); set("idle");
    },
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
