(function () {
  const A = window.ALBUM;
  const santos = A.santos.slice().sort((a, b) => a.numero - b.numero);
  const total = A.categorias.reduce((n, c) => n + Math.max(c.casilleros, santos.filter(s => s.categoria === c.id).length), 0);

  document.getElementById("titulo").textContent = A.titulo;
  document.getElementById("subtitulo").textContent = A.subtitulo;
  document.getElementById("progreso-texto").textContent =
    `${santos.length} de ${total} figuritas pegadas`;
  document.getElementById("barra-relleno").style.width = (santos.length / total * 100) + "%";

  const link = s => `santo.html?id=${encodeURIComponent(s.id)}`;
  const fecha = f => {
    const [y, m, d] = f.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("es-UY", { day: "numeric", month: "long", year: "numeric" });
  };

  // Última entrega
  const ultima = santos.slice().sort((a, b) => (b.entrega || "").localeCompare(a.entrega || ""))[0];
  if (ultima) {
    const cat = A.categorias.find(c => c.id === ultima.categoria);
    const sec = document.getElementById("ultima");
    sec.hidden = false;
    sec.innerHTML = `
      <a class="ultima-fig figurita pegada" href="${link(ultima)}">${Figurita.dibujar(ultima)}</a>
      <div class="ultima-texto">
        <p class="etiqueta">Entrega de la semana · ${fecha(ultima.entrega)}</p>
        <h2>${ultima.nombre}</h2>
        <p class="lema">${ultima.lema || ""}</p>
        <p class="cat-chip" style="--c:${cat ? cat.color : "#555"}">${cat ? cat.nombre : ""}</p>
        <a class="boton" href="${link(ultima)}">Ver la diapositiva →</a>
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
    a.innerHTML = `${cat.nombre} <b>${deCat.length}/${casilleros}</b>`;
    indice.appendChild(a);

    const pag = document.createElement("section");
    pag.className = "pagina";
    pag.id = cat.id;
    pag.style.setProperty("--c", cat.color);
    let html = `<h2 class="pagina-titulo"><span>${cat.nombre}</span><small>${deCat.length} de ${casilleros}</small></h2><div class="grilla">`;
    for (let i = 0; i < casilleros; i++) {
      const s = deCat[i];
      if (s) {
        html += `<a class="casillero figurita pegada" href="${link(s)}" title="${s.nombre}" style="--giro:${((s.numero * 37) % 7) - 3}deg">${Figurita.dibujar(s)}</a>`;
      } else {
        html += `<div class="casillero vacio" aria-label="Casillero vacío"><span>?</span><small>Próximamente</small></div>`;
      }
    }
    html += `</div>`;
    pag.innerHTML = html;
    paginas.appendChild(pag);
  });
})();
