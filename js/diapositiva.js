(function () {
  const A = window.ALBUM;
  const params = new URLSearchParams(location.search);
  const santo = A.santos.find(s => s.id === params.get("id"));
  const slideEl = document.getElementById("slide");

  if (!santo) {
    slideEl.innerHTML = `<div class="slide-cuerpo"><h2>No encontramos ese santo</h2><p><a href="index.html">Volver al álbum</a></p></div>`;
    return;
  }

  const cat = A.categorias.find(c => c.id === santo.categoria) || { nombre: "", color: "#555" };
  document.title = `${santo.nombre} · Álbum de Santos`;
  document.body.style.setProperty("--c", cat.color);

  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
  const parrafo = p => {
    const m = /^(Tradición|Leyenda):\s*/.exec(p);
    if (m) return `<p class="aviso"><span>${m[1]}</span>${esc(cap(p.slice(m[0].length)))}</p>`;
    return `<p>${esc(p)}</p>`;
  };

  const figura = sl => {
    const im = sl.imagen;
    if (!im) return "";
    const credito = im.credito ? `<small class="credito">${esc(im.credito)}${im.url ? ` · <a href="${esc(im.url)}" target="_blank" rel="noopener">Ver original</a>` : ""}</small>` : (im.url ? ` <a href="${esc(im.url)}" target="_blank" rel="noopener">Ver original</a>` : "");
    const pie = (im.pie || credito) ? `<figcaption>${esc(im.pie || "")}${credito}</figcaption>` : "";
    if (im.foto) return `<figure class="vineta pintura"><img src="${esc(im.foto)}" alt="${esc(im.alt || im.pie || "")}" onerror="this.closest('figure').classList.add('sin-foto')">${pie}</figure>`;
    const svg = window.Vinetas ? Vinetas.dibujar(im, cat.color) : "";
    return svg ? `<figure class="vineta">${svg}${pie}</figure>` : "";
  };
  const conImagen = (sl, html) => {
    const f = figura(sl);
    return f ? `<div class="con-imagen">${html}${f}</div>` : html;
  };

  const adorno = santo.adorno || "";
  const sep = adorno && window.Vinetas ? Vinetas.separador(adorno) : "";

  function render(sl) {
    switch (sl.tipo) {
      case "portada":
        return `<div class="slide-portada">
          <div class="portada-fig">${Figurita.dibujar(santo)}</div>
          <div class="portada-texto">
            <p class="cat-chip" style="--c:${cat.color}">${esc(cat.nombre)}</p>
            <h1>${esc(sl.titulo || santo.nombre)}</h1>
            <p class="bajada">${esc(sl.bajada || santo.lema || "")}</p>
            <p class="vida">${esc(santo.vida || "")}</p>
            <p class="fiesta-mini">Fiesta: ${esc(santo.fiesta || "")}</p>
          </div></div>`;
      case "datos":
        return `<div class="slide-cuerpo">${conImagen(sl, `<div><h2>${esc(sl.titulo)}</h2>${sep}<dl class="datos">
          ${(sl.datos || []).map(d => `<div><dt>${esc(d.etiqueta)}</dt><dd>${esc(d.valor)}</dd></div>`).join("")}
          </dl></div>`)}</div>`;
      case "curioso":
        return `<div class="slide-cuerpo curioso">${conImagen(sl, `<div><p class="estrella">✦</p><h2>${esc(sl.titulo)}</h2>${sep}
          ${(sl.parrafos || []).map(parrafo).join("")}</div>`)}</div>`;
      case "recomendacion":
        return `<div class="slide-cuerpo"><h2>${esc(sl.titulo || "Para seguir conociéndolo")}</h2>${sep}
          ${(sl.parrafos || []).map(parrafo).join("")}
          <ul class="recos">${(sl.items || []).map(it => `<li>
            <span class="reco-icono">${window.Vinetas ? Vinetas.icono(it.tipo) : ""}</span>
            <div><p class="reco-tipo">${esc(it.tipo)}</p>
            <p class="reco-titulo">${it.url ? `<a href="${esc(it.url)}" target="_blank" rel="noopener">${esc(it.titulo)}</a>` : esc(it.titulo)}</p>
            ${it.autor ? `<p class="reco-autor">${esc(it.autor)}</p>` : ""}
            ${it.detalle ? `<p class="reco-detalle">${esc(it.detalle)}</p>` : ""}</div></li>`).join("")}</ul></div>`;
      case "fuentes":
        return `<div class="slide-cuerpo"><h2>${esc(sl.titulo || "Fuentes")}</h2>${sep}
          <ul class="fuentes">${(santo.fuentes || []).map(f =>
            `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.texto)}</a></li>`).join("")}</ul>
          <p class="nota">La figurita y los dibujos son propios, hechos por código. Las pinturas antiguas son de dominio público y llevan su crédito. Cuando un dato es tradición o leyenda, se aclara.</p>
          <div class="cierre">
            ${siguiente ? `<a class="boton" href="santo.html?id=${encodeURIComponent(siguiente.id)}">Siguiente figurita: ${esc(siguiente.nombre)} →</a>` : ""}
            <a class="boton ${siguiente ? "secundario" : ""}" href="index.html">Volver al álbum</a>
          </div></div>`;
      default:
        return `<div class="slide-cuerpo">${conImagen(sl, `<div><h2>${esc(sl.titulo)}</h2>${sep}${(sl.parrafos || []).map(parrafo).join("")}</div>`)}</div>`;
    }
  }

  const orden = A.santos.slice().sort((a, b) => a.numero - b.numero);
  const siguiente = orden[orden.indexOf(santo) + 1];
  const slides = santo.slides;
  const puntos = document.getElementById("puntos");
  slides.forEach((s, i) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", `Diapositiva ${i + 1}: ${s.titulo || ""}`);
    b.onclick = () => ir(i);
    puntos.appendChild(b);
  });

  let actual = 0;
  function ir(i) {
    actual = Math.max(0, Math.min(slides.length - 1, i));
    slideEl.className = "slide entra";
    slideEl.innerHTML = render(slides[actual]) + (window.Vinetas && adorno ? Vinetas.adorno(adorno) + (slides[actual].tipo === "portada" ? Vinetas.petalos(adorno) : "") : "");
    void slideEl.offsetWidth;
    slideEl.className = "slide";
    document.getElementById("contador").textContent = `${actual + 1} / ${slides.length}`;
    [...puntos.children].forEach((b, j) => b.classList.toggle("activo", j === actual));
    document.getElementById("anterior").disabled = actual === 0;
    document.getElementById("siguiente").disabled = actual === slides.length - 1;
    document.getElementById("avance").style.width = ((actual + 1) / slides.length * 100) + "%";
    history.replaceState(null, "", `?id=${encodeURIComponent(santo.id)}#${actual + 1}`);
  }

  document.getElementById("anterior").onclick = () => ir(actual - 1);
  document.getElementById("siguiente").onclick = () => ir(actual + 1);
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); ir(actual + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); ir(actual - 1); }
    else if (e.key === "Home") ir(0);
    else if (e.key === "End") ir(slides.length - 1);
    else if (e.key === "Escape" && !document.fullscreenElement) location.href = "index.html";
    else if (e.key === "f" || e.key === "F") pantalla();
  });
  let x0 = null;
  document.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) ir(actual + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  // Compartir y pantalla completa
  const avisar = t => { const a = document.getElementById("aviso-copiado"); a.textContent = t; a.hidden = false; setTimeout(() => a.hidden = true, 2200); };
  document.getElementById("compartir").onclick = async () => {
    const url = location.href.split("#")[0];
    try {
      if (navigator.share) await navigator.share({ title: santo.nombre, text: `${santo.nombre} · Álbum de Santos`, url });
      else { await navigator.clipboard.writeText(url); avisar("Link copiado"); }
    } catch (e) { /* el usuario canceló */ }
  };
  const btnP = document.getElementById("pantalla");
  function pantalla() {
    if (!document.fullscreenEnabled) return;
    if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen();
  }
  if (!document.fullscreenEnabled) btnP.hidden = true;
  btnP.onclick = pantalla;
  document.addEventListener("fullscreenchange", () => {
    btnP.textContent = document.fullscreenElement ? "Salir de pantalla completa" : "Pantalla completa";
    document.body.classList.toggle("proyectando", !!document.fullscreenElement);
  });

  ir((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
