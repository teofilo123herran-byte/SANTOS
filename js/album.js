(function () {
  const A = window.ALBUM;
  const santos = A.santos.slice().sort((a, b) => a.numero - b.numero);
  const total = A.categorias.reduce((n, c) => n + Math.max(c.casilleros, santos.filter(s => s.categoria === c.id).length), 0);
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const norm = t => String(t || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

  document.getElementById("titulo").textContent = A.titulo;
  document.getElementById("subtitulo").textContent = A.subtitulo;
  document.getElementById("progreso-texto").textContent =
    `${santos.length} de ${total} figuritas pegadas`;
  document.getElementById("barra-relleno").style.width = (santos.length / total * 100) + "%";

  const link = s => `santo.html?id=${encodeURIComponent(s.id)}`;
  const fecha = (f, conAnio = true) => {
    const [y, m, d] = f.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-UY",
      conAnio ? { day: "numeric", month: "long", year: "numeric" } : { weekday: "long", day: "numeric", month: "long" });
  };

  // Próxima entrega: los domingos
  const hoy = new Date();
  const dom = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() + ((7 - hoy.getDay()) % 7));
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const yaHoy = santos.some(s => s.entrega === iso(hoy));
  if (hoy.getDay() === 0 && yaHoy) dom.setDate(dom.getDate() + 7);
  document.getElementById("proxima").textContent =
    hoy.getDay() === 0 && !yaHoy ? "La figurita nueva llega hoy a la tarde" : `Próxima figurita: ${fecha(iso(dom), false)}`;

  // Última entrega
  const ultima = santos.slice().sort((a, b) => (b.entrega || "").localeCompare(a.entrega || ""))[0];
  if (ultima) {
    const cat = A.categorias.find(c => c.id === ultima.categoria);
    const sec = document.getElementById("ultima");
    sec.hidden = false;
    sec.innerHTML = `
      <a class="ultima-fig figurita pegada" href="${link(ultima)}" aria-label="Abrir la diapositiva de ${esc(ultima.nombre)}">${Figurita.dibujar(ultima)}</a>
      <div class="ultima-texto">
        <p class="etiqueta">Figurita de la semana · ${fecha(ultima.entrega)}</p>
        <h2>${esc(ultima.nombre)}</h2>
        <p class="lema">${esc(ultima.lema)}</p>
        <ul class="ficha">
          ${ultima.fiesta ? `<li><b>Fiesta</b>${esc(ultima.fiesta)}</li>` : ""}
          ${ultima.patrono ? `<li><b>Patrona/o de</b>${esc(ultima.patrono)}</li>` : ""}
        </ul>
        <p class="cat-chip" style="--c:${cat ? cat.color : "#555"}">${cat ? esc(cat.nombre) : ""}</p>
        <a class="boton" href="${link(ultima)}">Ver su historia →</a>
      </div>`;
  }

  // Índice y páginas
  const indice = document.getElementById("indice");
  const paginas = document.getElementById("paginas");
  A.categorias.forEach(cat => {
    const deCat = santos.filter(s => s.categoria === cat.id);
    const casilleros = Math.max(cat.casilleros, deCat.length);

    const a = document.createElement("a");
    a.href = "#" + cat.id;
    a.style.setProperty("--c", cat.color);
    a.innerHTML = `${esc(cat.nombre)} <b>${deCat.length}/${casilleros}</b>`;
    a.onclick = () => { document.getElementById(cat.id).open = true; };
    indice.appendChild(a);

    const pag = document.createElement("details");
    pag.className = "pagina";
    pag.id = cat.id;
    pag.open = deCat.length > 0;
    pag.style.setProperty("--c", cat.color);
    const pct = Math.round(deCat.length / casilleros * 100);
    let html = `<summary class="pagina-titulo"><span>${esc(cat.nombre)}</span>
      <small><i class="mini-barra"><i style="width:${pct}%"></i></i>${deCat.length} de ${casilleros}</small></summary>`;
    if (!deCat.length) html += `<p class="vacia">Todavía no hay figuritas en esta página. Van apareciendo los domingos.</p>`;
    html += `<div class="grilla">`;
    for (let i = 0; i < casilleros; i++) {
      const s = deCat[i];
      if (s) {
        const clave = norm([s.nombre, s.patrono, s.lema, s.fiesta, cat.nombre].join(" "));
        html += `<a class="casillero figurita pegada" href="${link(s)}" data-buscar="${esc(clave)}" aria-label="${esc(s.nombre)}: ver su historia" style="--giro:${((s.numero * 37) % 7) - 3}deg">${Figurita.dibujar(s)}</a>`;
      } else {
        html += `<div class="casillero vacio" aria-hidden="true"><span>${i + 1}</span></div>`;
      }
    }
    html += `</div>`;
    pag.innerHTML = html;
    paginas.appendChild(pag);
  });

  // Si llegan con #categoria en el link, abrir esa página
  if (location.hash) { const d = document.getElementById(location.hash.slice(1)); if (d && d.tagName === "DETAILS") d.open = true; }

  // Buscador
  const input = document.getElementById("buscar");
  const aviso = document.getElementById("sin-resultados");
  input.addEventListener("input", () => {
    const q = norm(input.value.trim());
    document.body.classList.toggle("buscando", !!q);
    let n = 0;
    document.querySelectorAll(".pagina").forEach(p => {
      let hay = 0;
      p.querySelectorAll(".pegada").forEach(f => {
        const ok = !q || f.dataset.buscar.includes(q);
        f.hidden = !ok; if (ok) hay++;
      });
      p.hidden = !!q && !hay;
      if (q && hay) p.open = true;
      n += hay;
    });
    aviso.hidden = !q || n > 0;
    aviso.textContent = `Todavía no hay ninguna figurita que coincida con "${input.value.trim()}". Puede llegar en las próximas entregas.`;
  });
})();
