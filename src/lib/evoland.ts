import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Copy } from "../data/profile";

const PROTO = join(
  process.cwd(),
  "docs/artefactos/prototipos/rac-mart-fase1-prototipo.html",
);

const CONTACT_FORM_RE =
  /<form class="form" onsubmit="return false">[\s\S]*?<\/form>/;

function contactFormHtml(locale: "es" | "en", form: Copy["form"], note: string) {
  const namePh = locale === "en" ? "Your name" : "Tu nombre";
  const emailPh = locale === "en" ? "you@email.com" : "tu@email.com";
  const msgPh = locale === "en" ? "Message" : "Mensaje";
  return `<form class="form" data-contact data-locale="${locale}" data-msg-ok="${escapeAttr(form.ok)}" data-msg-err="${escapeAttr(form.err)}" data-msg-invalid="${escapeAttr(form.invalid)}" data-msg-missing="${escapeAttr(form.missing)}" data-msg-sending="${escapeAttr(form.sending)}" data-msg-send="${escapeAttr(form.send)}" novalidate>
              <p class="hp" aria-hidden="true"><label>Company<input name="company" type="text" tabindex="-1" autocomplete="off"></label></p>
              <label>${escapeHtml(form.name)}<input name="name" type="text" autocomplete="name" required maxlength="120" placeholder="${escapeAttr(namePh)}"></label>
              <label>${escapeHtml(form.email)}<input name="email" type="email" autocomplete="email" required maxlength="200" placeholder="${escapeAttr(emailPh)}"></label>
              <label>${escapeHtml(form.message)}<textarea name="message" rows="3" required maxlength="4000" placeholder="${escapeAttr(msgPh)}"></textarea></label>
              <p class="form-note">${escapeHtml(note)}</p>
              <button type="submit">${escapeHtml(form.send)}</button>
              <p class="form-status" role="status"></p>
            </form>`;
}

function contactScript(supabaseUrl: string, supabaseKey: string) {
  return `<script type="module">
(function () {
  const url = ${JSON.stringify(supabaseUrl)};
  const key = ${JSON.stringify(supabaseKey)};
  function bind() {
    const form = document.querySelector("form[data-contact]");
    if (!form || form.dataset.bound === "1") return;
    form.dataset.bound = "1";
    const status = form.querySelector(".form-status");
    const button = form.querySelector("button[type='submit']");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!status || !button) return;
      status.textContent = "";
      const data = new FormData(form);
      if (String(data.get("company") || "").trim()) return;
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const message = String(data.get("message") || "").trim();
      const emailOk = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
      if (!name || !emailOk || !message) {
        status.textContent = form.dataset.msgInvalid || "";
        return;
      }
      if (!url || !key) {
        status.textContent = form.dataset.msgMissing || "";
        return;
      }
      button.disabled = true;
      button.textContent = form.dataset.msgSending || "";
      const { createClient } = await import("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm");
      const supabase = createClient(url, key);
      const { error } = await supabase.from("contact_messages").insert({
        name, email, message,
        locale: form.dataset.locale === "en" ? "en" : "es",
      });
      button.disabled = false;
      button.textContent = form.dataset.msgSend || "";
      if (error) {
        status.textContent = form.dataset.msgErr || "";
        return;
      }
      form.reset();
      status.textContent = form.dataset.msgOk || "";
    });
  }
  bind();
})();
</script>`;
}

function escapeHtml(s: string) {
  return s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function escapeAttr(s: string) {
  return escapeHtml(s).replaceAll("'", "&#39;");
}

export function buildEvolandHtml(opts: {
  locale: "es" | "en";
  title: string;
  description: string;
  form: Copy["form"];
  note: string;
  otherLangHref: string;
  otherLangLabel: string;
  supabaseUrl: string;
  supabaseKey: string;
  canonical: string;
  /** staging = noindex, no sitemap noise, cache-busted icons */
  mode?: "production" | "staging";
  assetVersion?: string;
}) {
  let html = readFileSync(PROTO, "utf8");
  const mode = opts.mode ?? "production";
  const v = encodeURIComponent(opts.assetVersion || "0");
  const stagingMeta =
    mode === "staging"
      ? `<meta name="robots" content="noindex, nofollow, noarchive">\n<meta name="googlebot" content="noindex, nofollow">`
      : "";
  const canonicalTag =
    mode === "staging"
      ? ""
      : `<link rel="canonical" href="${escapeAttr(opts.canonical)}">`;
  const iconTags = `<link rel="icon" href="/favicon.ico?v=${v}" sizes="any">\n<link rel="icon" href="/logo-mark.png?v=${v}" type="image/png" sizes="192x192">\n<link rel="apple-touch-icon" href="/logo.png?v=${v}">`;

  html = html
    .replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(opts.title)}</title>\n<meta name="description" content="${escapeAttr(opts.description)}">\n${stagingMeta}\n${canonicalTag}\n${iconTags}`,
    )
    .replace(
      'href="../identidad/tokens.css"',
      'href="/evoland/tokens.css"',
    )
    .replaceAll('src="avatar-', 'src="/evoland/avatar-')
    .replaceAll('src="photo-proto.jpg"', 'src="/evoland/photo-proto.jpg"')
    .replace(
      "lang=\"es\"",
      `lang="${opts.locale}"`,
    );

  // Face map used by setFace() must point at public assets
  html = html.replace(
    /const faces = \{[\s\S]*?\};/,
    `const faces = {
    '1bit': '/evoland/avatar-1bit.jpg',
    '16color': '/evoland/avatar-16color.jpg',
    '8bit': '/evoland/avatar-8bit.jpg',
    '16bit': '/evoland/avatar-16bit.jpg',
    soft3d: '/evoland/avatar-anime.jpg',
    real: '/evoland/photo-proto.jpg',
  };`,
  );

  html = html.replace(
    CONTACT_FORM_RE,
    contactFormHtml(opts.locale, opts.form, opts.note),
  );

  // Language switch chip in the HUD (C-16) — not a scroll/UI hint
  const langPrefix = opts.locale === "en" ? "Language" : "Idioma";
  const langHreflang = opts.locale === "en" ? "es" : "en";
  const langSwitch = `<a class="lang-switch" href="${escapeAttr(opts.otherLangHref)}" hreflang="${langHreflang}" lang="${langHreflang}">${escapeHtml(langPrefix)} · ${escapeHtml(opts.otherLangLabel)}</a>`;
  html = html.replace(
    /<a class="lang-switch"[^>]*>[\s\S]*?<\/a>/,
    langSwitch,
  );

  // Production theme-color for cyber first paint
  html = html.replace(
    '<meta name="viewport"',
    '<meta name="theme-color" content="#0a0610">\n<meta name="viewport"',
  );

  // Warm CDN cache for era faces (avoids flash of previous avatar on Vercel).
  const facePreloads = [
    "/evoland/avatar-1bit.jpg",
    "/evoland/avatar-16color.jpg",
    "/evoland/avatar-8bit.jpg",
    "/evoland/avatar-16bit.jpg",
    "/evoland/avatar-anime.jpg",
    "/evoland/photo-proto.jpg",
  ]
    .map((href) => `<link rel="preload" as="image" href="${href}">`)
    .join("\n");
  html = html.replace("</head>", `${facePreloads}\n</head>`);

  html = html.replace(
    "</body>",
    `${contactScript(opts.supabaseUrl, opts.supabaseKey)}\n</body>`,
  );

  return html;
}
