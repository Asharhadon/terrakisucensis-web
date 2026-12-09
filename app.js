// Terra Kisucensis – obsah sa načítava z priečinka /data (upravuje sa v administrácii Pages CMS)
(async () => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = async n => { try { const r = await fetch("data/" + n + ".json", { cache: "no-cache" }); return r.ok ? await r.json() : null; } catch (e) { return null; } };
  const [T, Z, M, K, C, P, L, KT] = await Promise.all(["texty", "zborniky", "milniky", "konferencie", "cinnost", "publikacie", "linky", "kontakt"].map(get));
  const set = (id, v) => { const el = $(id); if (el && v != null) el.textContent = v; };
  const paras = t => String(t || "").split(/\n\s*\n/).filter(Boolean).map(p => `<p>${esc(p.trim())}</p>`).join("");

  if (T) {
    set("t-h1", T.uvod_nadpis); set("t-h2", T.uvod_podnadpis); set("t-lead", T.uvod_text);
    set("t-onas", T.o_nas_nadpis); $("t-onastext").innerHTML = paras(T.o_nas_text);
    set("t-zb", T.zbornik_text); set("t-kt", T.kontakt_text);
  }
  if (M) $("steps").innerHTML = M.map(m => `<li><b>${esc(m.datum)}</b><span>${esc(m.text)}</span></li>`).join("");
  if (K) { $("conf").innerHTML = K.map(k => `<li><b>${esc(k.rok)}</b><span>${esc(k.nazov)}</span></li>`).join(""); set("n-konf", K.length); }
  if (C) $("bento").insertAdjacentHTML("beforeend", C.map((c, i) => `<div class="bx${i === 0 ? " w g" : ""}"><span class="n">${esc(c.stitok)}</span><h3>${esc(c.nazov)}</h3><p>${esc(c.text)}</p></div>`).join(""));
  if (Z) {
    set("n-zb", Z.length);
    $("vols").innerHTML = Z.filter(v => (v.obsah && v.obsah.length) || v.pdf).map(v => `<article class="vol"><div class="cover"><small>TERRA KISUCENSIS</small><b>${esc(v.rocnik)}</b><span>${esc(v.rok)}</span></div><div class="bd"><div><h3 style="font-size:19px">${esc(v.nazov || `Terra Kisucensis ${v.rocnik} / ${v.rok}`)}</h3><p class="meta">${esc(v.popis)}</p></div>${v.obsah && v.obsah.length ? `<details><summary>Obsah ročníka →</summary><ol>${v.obsah.map(o => `<li>${esc(o.titul)}${o.autor ? ` <i>(${esc(o.autor)})</i>` : ""}</li>`).join("")}</ol></details>` : ""}${v.pdf ? `<div class="dl"><a class="pill py" href="${esc(v.pdf)}" download>Stiahnuť PDF${v.velkost ? " · " + esc(v.velkost) : ""}</a></div>` : `<p class="na">Elektronická verzia sa pripravuje.</p>`}</div></article>`).join("");
    $("shelf").innerHTML = Z.map(v => `<span class="${v.pdf ? "on" : ""}">${esc(v.rocnik)}${v.rok ? " " + esc(v.rok) : ""}${v.pdf ? " · PDF" : ""}</span>`).join("");
  }
  if (P) $("pub").innerHTML = P.map(p => `<strong>${esc(p.nazov)}</strong>${p.rok ? ` (${esc(p.rok)})` : ""}`).join("<br>");
  if (L) $("lk").innerHTML = L.map(l => `<li><a href="${esc(l.url)}"><span><b>${esc(l.nazov)}</b><span>${esc(l.popis)}</span></span><i aria-hidden="true">↗</i></a></li>`).join("");
  if (KT) {
    const m = $("k-mail"); m.textContent = KT.email; m.href = "mailto:" + KT.email;
    $("k-adr").innerHTML = `${esc(KT.nazov)}<br>${esc(KT.adresa)}`;
    set("k-tel", KT.telefon); set("k-ico", KT.ico); set("iban", KT.iban);
    set("k-bankl", "Bankové spojenie" + (KT.banka ? " – " + KT.banka : ""));
    $("cp").addEventListener("click", async e => { try { await navigator.clipboard.writeText(String(KT.iban).replace(/\s/g, "")); e.target.textContent = "Skopírované"; } catch (err) { e.target.textContent = "IBAN je vyššie"; } });
  }

  // navigácia
  const nav = $("nav"); const onS = () => nav.classList.toggle("sc", scrollY > 40); addEventListener("scroll", onS, { passive: true }); onS();
  const links = [...document.querySelectorAll(".links a")];
  const io = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }, { rootMargin: "-45% 0px -50% 0px" });
  ["o-nas", "cinnost", "zbornik", "odkazy"].forEach(id => { const el = $(id); if (el) io.observe(el); });
})();
