// Giriş sayfası (/ ve /en/): ziyaretçi ilk ekranda Salih'i tanır, sonra işleri görür.
// Bilgiler content.js ve data/projects.json'dan gelir; burada yalnızca girişe özgü kısa metinler var.
const C = require("./content.js");

const T = {
  nav: { tr: "Sayfa bölümleri", en: "Page sections" },
  works: { tr: "İşler", en: "Work" },
  exp: { tr: "Deneyim", en: "Experience" },
  skills: { tr: "Beceriler", en: "Skills" },
  contact: { tr: "İletişim", en: "Contact" },
  role: { tr: "Oyun ve yazılım geliştiriyorum.", en: "I make games and software." },
  about: {
    tr: "Üniversitede oyun geliştirme okuyorum, 7 yıldır da kendi kendime kod yazıyorum. Unity'de oyun, React, Python ve Go ile uygulama yapıyorum; ikisini de fikirden yayına kadar götürüyorum.",
    en: "I study game development and have been teaching myself to code for 7 years. I make games in Unity and apps with React, Python and Go, and I take both from idea to release.",
  },
  facts: [
    { k: { tr: "Şu an", en: "Now" }, v: { tr: "Petra Cafe'de yazılım ve otomasyon danışmanı", en: "Software and automation consultant at Petra Cafe" } },
    { k: { tr: "Son staj", en: "Last internship" }, v: { tr: "Stoneograph, Ağustos 2026", en: "Stoneograph, August 2026" } },
    { k: { tr: "Kurduğum ekip", en: "Studio I founded" }, v: { tr: "Volpen: oyun, yazılım ve tasarım", en: "Volpen: games, software and design" } },
    { k: { tr: "Okul", en: "School" }, v: { tr: "Çanakkale Onsekiz Mart Üniversitesi, 2.\u00a0sınıf", en: "Çanakkale Onsekiz Mart University, 2nd\u00a0year" } },
  ],
  cv: { tr: "CV'yi indir", en: "Download CV" },
  mail: { tr: "E-posta gönder", en: "Send an email" },
  heroWork: { tr: "Son işim: Myriadex", en: "Latest work: Myriadex" },
  mxLead: { tr: "İzlediğin, okuduğun, oynadığın ve dinlediğin her şey tek listede.", en: "Everything you watch, read, play and listen to, in one list." },
  mxCase: [
    { h: { tr: "Sorun", en: "The problem" }, p: { tr: "Animeyi bir sitede, filmi başka sitede, kitabı bambaşka bir yerde takip ediyorsun. Myriadex yedi türü aynı listede topluyor.", en: "You track anime on one site, films on another and books somewhere else entirely. Myriadex keeps all seven kinds in the same list." } },
    { h: { tr: "Benim payım", en: "My part" }, p: { tr: "Tasarım, arayüz, veritabanı ve sunucu tarafı: hepsini tek başıma yapıyorum. React, TypeScript, Supabase ve Cloudflare Workers ile.", en: "Design, interface, database and server side: I do all of it myself, with React, TypeScript, Supabase and Cloudflare Workers." } },
    { h: { tr: "Zor kısmı", en: "The hard part" }, p: { tr: "Veri 24 ayrı katalog sağlayıcısından geliyor. Biri kapanınca arama ötekilerle sürüyor, katalog da her gece kendiliğinden büyüyor.", en: "The data comes from 24 catalog providers. If one goes down, search carries on with the others, and the catalog grows by itself every night." } },
  ],
  mxNums: [
    { v: "7", k: { tr: "kategori", en: "categories" } }, { v: "19", k: { tr: "arayüz dili", en: "interface languages" } },
    { v: "24", k: { tr: "katalog sağlayıcısı", en: "catalog providers" } }, { v: { tr: "71 bin", en: "71k" }, k: { tr: "satır TypeScript", en: "lines of TypeScript" } },
  ],
  mxOpen: { tr: "Myriadex'i aç", en: "Open Myriadex" },
  details: { tr: "Ayrıntıları oku", en: "Read more" },
  moreGames: { tr: "Oyunlar", en: "Games" },
  moreCode: { tr: "Diğer yazılımlar", en: "Other software" },
  expTitle: { tr: "Nerelerde çalıştım", en: "Where I've worked" },
  schoolTitle: { tr: "Okul ve topluluk", en: "School and community" },
  skillsTitle: { tr: "Neyi nerede kullandım", en: "What I've used, and where" },
  langs: { tr: "Diller", en: "Languages" },
  magTitle: { tr: "Aynı işler, dergi olarak", en: "The same work, as a magazine" },
  magText: { tr: "Bir sayıya tıkla, alttaki oklarla ya da ok tuşlarıyla sayfaları çevir.", en: "Click an issue, then flip the pages with the arrows below or your arrow keys." },
  magFrame: { tr: "YAZITAŞ dergisi: masadaki üç sayı", en: "YAZITAŞ magazine: three issues on a desk" },
  magCta: { tr: "Tam ekran aç", en: "Open full screen" },
  contactTitle: { tr: "Birlikte çalışalım", en: "Let's work together" },
  contactText: { tr: "Staj, ekip ya da proje için yazabilirsin. Her mesajı okuyorum.", en: "Write to me about internships, teams or projects. I read every message." },
};

// Görselli ikinci sıra; kalanlar adlarıyla listelenir
const SECOND = { game: ["the-rolling-pizz", "lets-cook-a-mask", "kralin-sozu"], code: ["nerobot", "raipy", "oyun-vitrini"] };

module.exports = function home(h) {
  const { lang, L, esc, icon, brand, head, projects, issueUrl, deskUrl, homeUrl, cvHref, legacy, jsonld } = h;
  const other = lang === "tr" ? "en" : "tr";
  const t = (k) => esc(L(T[k]));
  const blank = `<span class="sr"> ${esc(L(C.ui.externalHint))}</span>`;
  const out = (href, text, cls) => `<a class="${cls}" href="${esc(href)}" target="_blank" rel="noopener">${text}${blank}</a>`;
  const pageHref = (p) => `${issueUrl(lang, p.track === "game" ? "oyun" : "yazilim")}#${p.id}`;
  const pic = (im, sizes) => `<img src="/assets/img/${esc(im.src)}" width="${im.w || 1200}" height="${im.h || 675}" alt="${esc(L(im.alt))}" loading="lazy" decoding="async"${im.focus ? ` style="object-position:${esc(im.focus)}"` : ""}>`;
  const vis = projects.filter((p) => !p.hidden);
  const byId = (id) => vis.find((p) => p.id === id);
  const linkLabel = (l) => esc(L(C.ui.links[l.label]));

  const mx = byId("myriadex");
  const mxSite = mx.links.find((l) => l.label === "open").href;
  // Piksel tilkiler süstür: ekran okuyucuya okunmaz
  const fox = (cls) => `<span class="fox ${cls}" aria-hidden="true"></span>`;

  const second = (track) => {
    const list = SECOND[track].map(byId).filter((p) => p && p.image);
    const names = vis.filter((p) => p.track === track && p !== mx && !list.includes(p));
    return `
      <section class="more" aria-labelledby="more-${track}">
        <h2 id="more-${track}">${t(track === "game" ? "moreGames" : "moreCode")}</h2>
        <ul class="more-grid">${list.map((p) => `
          <li><a class="work" href="${pageHref(p)}">${pic(p.image)}<h3 class="work-t" translate="no">${esc(p.title)}</h3><span class="work-k">${esc(L(p.kind))}</span></a></li>`).join("")}
        </ul>
        <ul class="rest">${names.map((p) => `<li><a href="${pageHref(p)}"><b translate="no">${esc(p.title)}</b><span>${esc(L(p.kind))}</span></a></li>`).join("")}</ul>
      </section>`;
  };

  const jobs = C.work.map((w) => `
        <li class="job">
          <p class="job-when">${esc(L(w.date))}</p>
          <div><h3>${esc(L(w.title))}</h3><p class="job-org">${esc(L(w.org))}</p>
          <ul class="job-did">${L(w.bullets).map((b) => `<li>${esc(b)}</li>`).join("")}</ul></div>
        </li>`).join("");
  const school = C.school.map((s) => `<li><b>${esc(L(s.title))}</b><span>${esc(L(s.org))}${L(s.date) ? `, ${esc(L(s.date))}` : ""}</span></li>`).join("");
  const skills = C.skills.map((s) => `<div><dt>${esc(L(s.branch))}</dt><dd>${s.items.map((x) => esc(x.includes("|") ? x.split("|")[lang === "tr" ? 0 : 1] : x)).join(", ")}<span>${esc(L(s.used))}</span></dd></div>`).join("");
  const social = [["github", "GitHub", C.links.github], ["linkedin", "LinkedIn", C.links.linkedin], ["itchdotio", "itch.io", C.links.itch]]
    .map(([ic, name, href]) => `<li>${out(href, `${brand(ic)}<span>${name}</span>`, "soc")}</li>`).join("");

  return `<!doctype html>
<html lang="${lang}" data-theme="light" class="is-home">
<head>
${head}
<link rel="preload" href="/assets/img/myriadex.webp" as="image" type="image/webp">
<link rel="stylesheet" href="/assets/css/home.css">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<script>/* Eski dergi adresleri (/#kralin-sozu) ilgili sayıya gider */(function(){var l=${JSON.stringify(legacy)},h=location.hash.slice(1);if(Object.prototype.hasOwnProperty.call(l,h))location.replace(l[h]+"#"+h)})();</script>
</head>
<body>
<a class="skip" href="#main">${esc(L(C.ui.skip))}</a>
<header class="hbar">
  <a class="hbar-fox" href="#main" aria-label="Salih Yazıtaş">${fox("fox--yuz")}</a>
  <nav aria-label="${t("nav")}"><ul>
    <li><a href="#${lang === "tr" ? "isler" : "work"}">${t("works")}</a></li><li><a href="#${lang === "tr" ? "deneyim" : "experience"}">${t("exp")}</a></li><li><a href="#${lang === "tr" ? "beceriler" : "skills"}">${t("skills")}</a></li><li><a href="#${lang === "tr" ? "iletisim" : "contact"}">${t("contact")}</a></li>
  </ul></nav>
  <a class="tool" href="${homeUrl(other)}" hreflang="${other}" lang="${other}" aria-label="${esc(L(C.ui.langSwitch))}">${esc(L(C.ui.langSwitchShort))}</a>
  <button type="button" class="tool" data-theme-toggle aria-label="${lang === "tr" ? "Açık ya da koyu tema" : "Light or dark theme"}">${icon("sun", "px only-dark")}${icon("moon", "px only-light")}</button>
</header>

<main id="main">
  <section class="me" aria-labelledby="ad">
    <div class="wrap me-grid">
      <h1 id="ad" translate="no">Salih <span>Yazıtaş</span></h1>
      <div class="me-work">
        ${fox("fox--otur")}
        <a href="#myriadex"><img src="/assets/img/myriadex.webp" width="2000" height="1125" alt="${esc(L(mx.image.alt))}" fetchpriority="high"><span class="me-work-cap">${t("heroWork")}</span></a>
      </div>
      <div class="me-text">
        <p class="me-role">${t("role")}</p>
        <p class="me-about">${t("about")}</p>
        <p class="me-cta"><a class="hb hb--solid" href="${cvHref}" download>${icon("download", "px")}${t("cv")}</a><a class="hb" href="mailto:${C.links.email}">${t("mail")}</a></p>
        <ul class="socs">${social}</ul>
      </div>
      <dl class="me-facts">${T.facts.map((f) => `<div><dt>${esc(L(f.k))}</dt><dd>${esc(L(f.v))}</dd></div>`).join("")}</dl>
    </div>
  </section>

  <div id="${lang === "tr" ? "isler" : "work"}">
  <section class="mx" id="myriadex" aria-labelledby="h-mx">
    <div class="wrap">
      <div class="mx-head">
        <h2 id="h-mx"><img src="/assets/img/myriadex-logo.svg" width="1950" height="570" alt="Myriadex"></h2>
        <div><p class="mx-lead">${t("mxLead")}</p>
        <p class="me-cta">${out(mxSite, t("mxOpen"), "hb hb--lime")}<a class="hb" href="${pageHref(mx)}">${t("details")}</a></p></div>
      </div>
      <div class="mx-shots">${mx.gallery.map((g) => pic(g)).join("")}</div>
      <div class="mx-case">${T.mxCase.map((c) => `<div><h3>${esc(L(c.h))}</h3><p>${esc(L(c.p))}</p></div>`).join("")}</div>
      <dl class="mx-nums">${T.mxNums.map((n) => `<div><dt>${esc(L(n.k))}</dt><dd>${esc(L(n.v))}</dd></div>`).join("")}</dl>
    </div>
  </section>
  <div class="wrap band">${second("code")}${second("game")}
  </div>
  </div>

  <section class="wrap band" id="${lang === "tr" ? "deneyim" : "experience"}" aria-labelledby="h-exp">
    <h2 id="h-exp">${t("expTitle")}</h2>
    <div class="walk">${fox("fox--yuru")}</div>
    <ol class="jobs">${jobs}</ol>
    <h3 class="more-h">${t("schoolTitle")}</h3>
    <ul class="rest rest--plain">${school}</ul>
  </section>

  <section class="wrap band" id="${lang === "tr" ? "beceriler" : "skills"}" aria-labelledby="h-skill">
    <h2 id="h-skill">${t("skillsTitle")}</h2>
    <dl class="skills"><div><dt>${t("langs")}</dt><dd>${C.languages.map(esc).join(", ")}</dd></div>${skills}</dl>
  </section>

  <section class="mag-band" aria-labelledby="h-mag">
    <div class="wrap">
      <div class="mag-head"><div><h2 id="h-mag">${t("magTitle")}</h2><p>${t("magText")}</p></div><a class="mag-full" href="${deskUrl(lang)}">${t("magCta")}</a></div>
      <iframe class="mag-frame" src="${deskUrl(lang)}" title="${t("magFrame")}" loading="lazy"></iframe>
    </div>
  </section>

  <section class="wrap band contact" id="${lang === "tr" ? "iletisim" : "contact"}" aria-labelledby="h-contact">
    <h2 id="h-contact">${t("contactTitle")}</h2>
    <p>${t("contactText")}</p>
    <p class="contact-mail"><a href="mailto:${C.links.email}">${C.links.email}</a></p>
    <p class="me-cta"><button type="button" class="hb" data-copy="${C.links.email}" data-ok="${esc(L(C.ui.copied))}" data-fail="${esc(L(C.ui.copyFailed))}">${esc(L(C.ui.copyEmail))}</button><a class="hb" href="${cvHref}" download>${t("cv")}</a></p>
    <ul class="socs">${social}</ul>
    <p class="copy-note" role="status" aria-live="polite"></p>
    ${fox("fox--uyku")}
  </section>
</main>
<script src="/assets/js/home.js" defer></script>
</body>
</html>
`;
};
