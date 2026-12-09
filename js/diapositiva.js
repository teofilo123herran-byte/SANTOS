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
        return `<div class="slide-cuerpo"><h2>${esc(sl.titulo)}</h2><dl class="datos">
          ${(sl.datos || []).map(d => `<div><dt>${esc(d.etiqueta)}</dt><dd>${esc(d.valor)}</dd></div>`).join("")}
          </dl></div>`;
      case "curioso":
        return `<div class="slide-cuerpo curioso"><p class="estrella">✦</p><h2>${esc(sl.titulo)}</h2>
          ${(sl.parrafos || []).map(parrafo).join("")}</div>`;
      case "fuentes":
        return `<div class="slide-cuerpo"><h2>${esc(sl.titulo || "Fuentes")}</h2>
          <ul class="fuentes">${(santo.fuentes || []).map(f =>
            `<li><a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.texto)}</a></li>`).join("")}</ul>
          <p class="nota">La ilustración es un dibujo propio hecho por código. Cuando un dato es tradición o leyenda, se aclara.</p>
          <a class="boton" href="index.html">Volver al álbum</a></div>`;
      default:
        return `<div class="slide-cuerpo"><h2>${esc(sl.titulo)}</h2>${(sl.parrafos || []).map(parrafo).join("")}</div>`;
    }
  }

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
    slideEl.innerHTML = render(slides[actual]);
    void slideEl.offsetWidth;
    slideEl.className = "slide";
    document.getElementById("contador").textContent = `${actual + 1} / ${slides.length}`;
    [...puntos.children].forEach((b, j) => b.classList.toggle("activo", j === actual));
    document.getElementById("anterior").disabled = actual === 0;
    document.getElementById("siguiente").disabled = actual === slides.length - 1;
    history.replaceState(null, "", `?id=${encodeURIComponent(santo.id)}#${actual + 1}`);
  }

  document.getElementById("anterior").onclick = () => ir(actual - 1);
  document.getElementById("siguiente").onclick = () => ir(actual + 1);
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowRight" || e.key === "PageDown" || e.key === " ") { e.preventDefault(); ir(actual + 1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); ir(actual - 1); }
    else if (e.key === "Home") ir(0);
    else if (e.key === "End") ir(slides.length - 1);
    else if (e.key === "Escape") location.href = "index.html";
  });
  let x0 = null;
  document.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener("touchend", e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) ir(actual + (dx < 0 ? 1 : -1));
    x0 = null;
  });

  ir((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
