/*
  Viñetas: dibujos propios en SVG para acompañar las diapositivas.
  Sin imágenes externas ni derechos de autor.

  En los datos, una slide puede llevar:
    imagen: { dibujo: "ermita", pie: "Texto que va debajo del dibujo" }
  y algunos dibujos aceptan "datos" (lista de textos cortos):

    ciudad       ciudad colonial entre el mar y la cordillera. datos: [nombre, año]
    ermita       pequeña ermita de adobe en un huerto con flores
    bordado      bastidor de bordado con aguja e hilo
    cuidado      cuenco, pan y jarra: el servicio a los enfermos y pobres
    linea        línea de tiempo. datos: ["1617|Muere", "1668|Beata", ...]
    calendario   hojas de almanaque. datos: ["23|AGO", "30|AGO"]
    tormenta     tormenta sobre el mar con un barco
    corona       corona de rosas
    libro        libro abierto con pluma
    pozo         pozo de piedra con cartas
*/
(function () {
  const W = 320, H = 220;
  const esc = t => String(t == null ? "" : t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const TINTA = "#2b2118", PAPEL = "#fbf6e9", ORO = "#c9a227", ROJO = "#c8344a", VERDE = "#3f7d4e";

  const rosa = (x, y, s = 1, c = ROJO) => `<g transform="translate(${x} ${y}) scale(${s})">
    <circle r="7" fill="${c}"/><path d="M-4 -1 Q0 -6 4 -1 Q0 3 -4 -1Z" fill="#fff" opacity=".35"/>
    <circle r="2.4" fill="#8e1f30"/></g>`;
  const hoja = (x, y, r = 0, s = 1) => `<path transform="translate(${x} ${y}) rotate(${r}) scale(${s})" d="M0 0 Q8 -6 16 0 Q8 6 0 0Z" fill="${VERDE}"/>`;
  const cielo = (c1, c2) => `<rect width="${W}" height="${H}" fill="url(#cielo)"/>
    <defs><linearGradient id="cielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;

  const D = {
    ciudad(d, c) {
      const [nombre = "", anio = ""] = d;
      return `${cielo("#f6e3b8", "#fbf2dc")}
        <circle cx="250" cy="52" r="22" fill="#f2c45a" opacity=".9"/>
        <path d="M0 120 L40 70 L70 98 L110 52 L150 100 L190 64 L230 104 L270 72 L320 112 L320 150 L0 150Z" fill="#b9a27c"/>
        <path d="M110 52 L124 68 L100 70Z M190 64 L204 78 L180 80Z" fill="#fff" opacity=".8"/>
        <rect x="0" y="150" width="${W}" height="70" fill="#e7d3a8"/>
        <path d="M0 186 Q20 180 40 186 T80 186 T120 186 V220 H0Z" fill="#4f8fb0"/>
        <path d="M0 196 Q20 190 40 196 T80 196 T120 196" stroke="#fff" stroke-width="2" fill="none" opacity=".6"/>
        <g fill="${PAPEL}" stroke="${TINTA}" stroke-width="2">
          <rect x="150" y="118" width="120" height="62"/>
          <rect x="146" y="92" width="22" height="88"/><rect x="252" y="92" width="22" height="88"/>
          <path d="M146 92 L157 74 L168 92Z M252 92 L263 74 L274 92Z"/>
          <path d="M190 180 V150 Q210 132 230 150 V180Z" fill="${c}"/>
        </g>
        <path d="M157 74 V64 M153 68 H161 M263 74 V64 M259 68 H267" stroke="${TINTA}" stroke-width="2"/>
        <rect x="124" y="140" width="22" height="40" fill="#f0dfbd" stroke="${TINTA}" stroke-width="2"/>
        <rect x="278" y="146" width="30" height="34" fill="#f0dfbd" stroke="${TINTA}" stroke-width="2"/>
        ${nombre ? `<text x="24" y="40" font-family="Georgia,serif" font-size="26" font-weight="700" fill="${TINTA}">${esc(nombre)}</text>` : ""}
        ${anio ? `<text x="24" y="62" font-family="Georgia,serif" font-size="16" font-style="italic" fill="${c}">${esc(anio)}</text>` : ""}`;
    },
    ermita(d, c) {
      let flores = "";
      [[30, 190], [58, 200], [86, 186], [228, 194], [258, 184], [288, 198], [120, 204], [200, 206]].forEach(([x, y], i) => {
        flores += `<path d="M${x} ${y + 14} V${y}" stroke="${VERDE}" stroke-width="2"/>${hoja(x, y + 8, -30, .6)}${rosa(x, y, .8, i % 3 ? ROJO : "#e0698a")}`;
      });
      return `${cielo("#f8e7c4", "#fdf6e6")}
        <rect y="160" width="${W}" height="60" fill="#c9b07a"/>
        <path d="M0 160 Q80 150 160 160 T320 158 V172 H0Z" fill="#8fae6b"/>
        <circle cx="60" cy="96" r="34" fill="#6f9a5a"/><circle cx="84" cy="80" r="26" fill="#83ad69"/>
        <rect x="64" y="110" width="8" height="54" fill="#7a5532"/>
        <g stroke="${TINTA}" stroke-width="2">
          <path d="M140 92 L196 62 L252 92Z" fill="#a8543a"/>
          <rect x="150" y="92" width="92" height="74" fill="#d9a877"/>
          <path d="M184 166 V130 Q196 118 208 130 V166Z" fill="#5a3a22"/>
          <rect x="160" y="108" width="16" height="16" fill="#f6e1b5"/>
        </g>
        <path d="M196 62 V44 M188 52 H204" stroke="${TINTA}" stroke-width="3"/>
        <g stroke="#b9875a" stroke-width="1" opacity=".6"><path d="M150 112 H242 M150 132 H184 M208 132 H242 M150 150 H184 M208 150 H242"/></g>
        ${flores}`;
    },
    bordado(d, c) {
      return `${cielo("#f3e6cc", "#fbf4e4")}
        <ellipse cx="160" cy="200" rx="120" ry="10" fill="#000" opacity=".08"/>
        <circle cx="150" cy="112" r="84" fill="#fffdf6" stroke="#b48a4e" stroke-width="12"/>
        <circle cx="150" cy="112" r="76" fill="none" stroke="#8f6a37" stroke-width="2"/>
        <rect x="140" y="20" width="20" height="14" rx="3" fill="#8f6a37"/>
        <path d="M150 160 Q146 130 150 100" stroke="${VERDE}" stroke-width="4" fill="none" stroke-dasharray="4 3"/>
        <path d="M150 132 Q126 120 122 138 Q138 146 150 132Z M150 120 Q172 106 178 124 Q162 132 150 120Z" fill="${VERDE}" opacity=".85"/>
        <g stroke-dasharray="3 2" stroke-width="3" fill="none">
          <circle cx="150" cy="86" r="18" stroke="${ROJO}"/><circle cx="150" cy="86" r="10" stroke="#e0698a"/><circle cx="150" cy="86" r="3" stroke="#8e1f30"/>
        </g>
        <path d="M232 60 L286 170" stroke="#9aa3ab" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="235" cy="66" rx="2" ry="5" fill="#fff" stroke="#9aa3ab" transform="rotate(-27 235 66)"/>
        <path d="M235 66 Q200 40 176 70 Q166 82 170 96" stroke="${ROJO}" stroke-width="2" fill="none"/>
        <g transform="translate(262 186)"><rect x="-22" y="-10" width="44" height="20" rx="4" fill="${c}"/><rect x="-22" y="-3" width="44" height="6" fill="#fff" opacity=".35"/></g>`;
    },
    cuidado(d, c) {
      return `${cielo("#f3e6cc", "#fbf4e4")}
        <rect y="150" width="${W}" height="70" fill="#a77b4f"/><rect y="150" width="${W}" height="8" fill="#8a6440"/>
        <path d="M70 150 Q70 96 120 92 Q170 96 170 150Z" fill="#d7b48a" stroke="${TINTA}" stroke-width="2"/>
        <path d="M84 120 H156" stroke="#b98c5e" stroke-width="2"/>
        <path d="M60 150 H180" stroke="${TINTA}" stroke-width="3"/>
        <path d="M200 150 V96 Q200 84 212 84 H236 Q248 84 248 96 V150Z" fill="${c}" stroke="${TINTA}" stroke-width="2"/>
        <path d="M248 104 Q268 108 264 128 Q260 140 248 138" stroke="${TINTA}" stroke-width="3" fill="none"/>
        <path d="M206 84 Q224 70 242 84" fill="none" stroke="${TINTA}" stroke-width="2"/>
        <ellipse cx="110" cy="176" rx="42" ry="14" fill="#e9c98f" stroke="${TINTA}" stroke-width="2"/>
        <path d="M84 172 Q110 160 136 172" stroke="#c79c5c" stroke-width="2" fill="none"/>
        <path d="M110 70 Q104 58 112 48 M122 72 Q116 58 124 46 M98 72 Q92 60 100 50" stroke="#c9b9a0" stroke-width="2" fill="none" opacity=".8"/>
        <path d="M280 40 V76 M266 54 H294" stroke="${ORO}" stroke-width="5" stroke-linecap="round"/>`;
    },
    linea(d, c) {
      const pts = d.map(t => String(t).split("|"));
      const n = Math.max(pts.length, 1), x0 = 40, x1 = 280;
      let marcas = "";
      pts.forEach(([anio, txt], i) => {
        const x = n === 1 ? 160 : x0 + (x1 - x0) * i / (n - 1);
        marcas += `<circle cx="${x}" cy="110" r="13" fill="${i === n - 1 ? ORO : c}" stroke="${PAPEL}" stroke-width="4"/>
          <text x="${x}" y="80" text-anchor="middle" font-family="Georgia,serif" font-size="22" font-weight="700" fill="${TINTA}">${esc(anio)}</text>
          <text x="${x}" y="150" text-anchor="middle" font-family="system-ui,sans-serif" font-size="14" fill="${TINTA}">${esc(txt || "")}</text>`;
      });
      return `<rect width="${W}" height="${H}" fill="#f7eedb"/>
        <path d="M24 110 H296" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity=".5"/>
        ${marcas}
        ${rosa(286, 186, 1.6)}${hoja(258, 190, 200, 1.2)}`;
    },
    calendario(d, c) {
      const hojas = (d.length ? d : ["1|ENE"]).slice(0, 3).map(t => String(t).split("|"));
      const n = hojas.length, w = 104, gap = 22, x0 = (W - (n * w + (n - 1) * gap)) / 2;
      return `<rect width="${W}" height="${H}" fill="#f7eedb"/>` + hojas.map(([dia, mes], i) => {
        const x = x0 + i * (w + gap), dest = i === 0;
        return `<g transform="rotate(${i % 2 ? 3 : -3} ${x + w / 2} 110)">
          <rect x="${x + 4}" y="40" width="${w}" height="140" rx="10" fill="#000" opacity=".1"/>
          <rect x="${x}" y="34" width="${w}" height="140" rx="10" fill="#fffdf6" stroke="${TINTA}" stroke-width="2"/>
          <path d="M${x} 72 V44 Q${x} 34 ${x + 10} 34 H${x + w - 10} Q${x + w} 34 ${x + w} 44 V72Z" fill="${dest ? c : ORO}"/>
          <text x="${x + w / 2}" y="62" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="700" font-size="17" letter-spacing="3" fill="#fff">${esc(mes || "")}</text>
          <text x="${x + w / 2}" y="140" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="58" fill="${TINTA}">${esc(dia)}</text>
          <circle cx="${x + 26}" cy="34" r="5" fill="${TINTA}"/><circle cx="${x + w - 26}" cy="34" r="5" fill="${TINTA}"/>
        </g>`;
      }).join("") + rosa(40, 196, 1.3) + rosa(284, 30, 1.1);
    },
    tormenta(d, c) {
      let lluvia = "";
      for (let i = 0; i < 26; i++) { const x = 20 + (i * 47) % 290, y = 80 + (i * 29) % 70; lluvia += `<path d="M${x} ${y} l-6 14" stroke="#cfe0ea" stroke-width="2" stroke-linecap="round" opacity=".8"/>`; }
      return `${cielo("#3b4a5e", "#6f8296")}
        <g fill="#2b3646"><circle cx="80" cy="60" r="34"/><circle cx="130" cy="48" r="40"/><circle cx="184" cy="62" r="34"/><circle cx="236" cy="54" r="38"/><rect x="60" y="60" width="210" height="34"/></g>
        <path d="M178 86 L160 124 H176 L160 160 L206 112 H188 L204 86Z" fill="#f6d25c"/>
        ${lluvia}
        <path d="M0 170 Q20 160 40 170 T80 170 T120 170 T160 170 T200 170 T240 170 T280 170 T320 170 V220 H0Z" fill="#2f5d7c"/>
        <path d="M0 186 Q20 176 40 186 T80 186 T120 186 T160 186 T200 186 T240 186 T280 186 T320 186" stroke="#9fc3d6" stroke-width="2" fill="none"/>
        <g transform="translate(250 150) rotate(-8)">
          <path d="M-30 14 H30 L20 28 H-20Z" fill="#5a3a22"/>
          <path d="M0 14 V-34" stroke="#5a3a22" stroke-width="3"/>
          <path d="M2 -30 Q24 -12 2 8Z" fill="#efe6d2"/><path d="M-2 -26 Q-20 -10 -2 6Z" fill="#e2d6bd"/>
        </g>`;
    },
    corona(d, c) {
      let rs = "";
      for (let i = 0; i < 11; i++) { const a = Math.PI * (1.05 + i * 0.09), x = 160 + Math.cos(a) * 96, y = 150 + Math.sin(a) * 70; rs += hoja(x - 6, y + 6, i * 16 - 80, 1.1) + rosa(x, y, 1.6, i % 2 ? ROJO : "#e0698a"); }
      return `<rect width="${W}" height="${H}" fill="#f7eedb"/>
        <circle cx="160" cy="110" r="90" fill="${ORO}" opacity=".18"/>
        <path d="M64 150 Q160 60 256 150" stroke="#6a4b2a" stroke-width="5" fill="none"/>
        ${rs}`;
    },
    libro(d, c) {
      return `<rect width="${W}" height="${H}" fill="#f7eedb"/>
        <ellipse cx="160" cy="186" rx="120" ry="10" fill="#000" opacity=".08"/>
        <path d="M40 60 Q100 44 160 64 V180 Q100 160 40 176Z" fill="#fffdf6" stroke="${TINTA}" stroke-width="2"/>
        <path d="M280 60 Q220 44 160 64 V180 Q220 160 280 176Z" fill="#fffdf6" stroke="${TINTA}" stroke-width="2"/>
        <g stroke="#cbbd9b" stroke-width="3" stroke-linecap="round">
          <path d="M58 84 Q100 74 144 88 M58 102 Q100 92 144 106 M58 120 Q100 110 144 124 M58 138 Q100 128 120 136"/>
          <path d="M176 88 Q220 74 262 84 M176 106 Q220 92 262 102 M176 124 Q220 110 262 120"/>
        </g>
        <path d="M160 64 V188" stroke="${c}" stroke-width="5"/>
        <path d="M250 30 Q290 20 296 40 Q270 54 236 118 L232 114 Q240 60 250 30Z" fill="#fff" stroke="${TINTA}" stroke-width="2"/>`;
    },
    pozo(d, c) {
      return `${cielo("#f3e6cc", "#fbf4e4")}
        <rect y="168" width="${W}" height="52" fill="#c9b07a"/>
        <path d="M100 70 V168 M220 70 V168" stroke="#6a4b2a" stroke-width="8"/>
        <path d="M86 70 L160 40 L234 70Z" fill="#a8543a" stroke="${TINTA}" stroke-width="2"/>
        <rect x="90" y="120" width="140" height="56" rx="6" fill="#b8b0a2" stroke="${TINTA}" stroke-width="2"/>
        <g stroke="#8d8577" stroke-width="2"><path d="M90 138 H230 M90 156 H230 M120 120 V138 M160 120 V138 M200 120 V138 M140 138 V156 M180 138 V156 M110 156 V176 M150 156 V176 M190 156 V176"/></g>
        <ellipse cx="160" cy="120" rx="70" ry="8" fill="#3c3a36"/>
        ${[[120, 96, -14], [196, 92, 12], [158, 84, 4]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-16" y="-11" width="32" height="22" fill="#fffdf6" stroke="${TINTA}" stroke-width="1.5"/><path d="M-16 -11 L0 2 L16 -11" fill="none" stroke="${TINTA}" stroke-width="1.5"/></g>`).join("")}
        ${rosa(56, 180, 1.4)}${rosa(268, 184, 1.4)}`;
    }
  };

  /* Adornos: detalles que decoran todas las slides de un santo (campo "adorno").
     rosas | lirios | estrellas | palmas | ninguno */
  const flor = {
    rosas: (x, y, s, i) => rosa(x, y, s, i % 3 === 1 ? "#e0698a" : ROJO),
    lirios: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q-8 -10 -3 -18 Q0 -10 0 0Z M0 0 Q8 -10 3 -18 Q0 -10 0 0Z M0 0 Q-2 -14 0 -22 Q2 -14 0 0Z" fill="#fffdf6" stroke="#c9b98f" stroke-width="1"/><circle r="2" fill="${ORO}"/></g>`,
    estrellas: (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9 L2.6 -2.8 L9 -2.8 L3.8 1.2 L5.8 8 L0 4 L-5.8 8 L-3.8 1.2 L-9 -2.8 L-2.6 -2.8Z" fill="${ORO}"/>`,
    palmas: (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q6 -14 2 -28" stroke="${VERDE}" stroke-width="2" fill="none"/>${[0, 1, 2, 3].map(k => hoja(1 + k, -6 - k * 6, -150 + k * 10, .5) + hoja(2 + k, -6 - k * 6, -30 - k * 10, .5)).join("")}</g>`
  };
  function ramo(tipo, conHojas) {
    const f = flor[tipo]; if (!f) return "";
    const pts = [[18, 18, 1.7], [44, 12, 1.2], [14, 46, 1.2], [66, 10, .8], [10, 72, .8], [38, 36, 1]];
    let h = conHojas && tipo !== "estrellas" ? hoja(30, 26, 20, 1.3) + hoja(24, 30, 80, 1.1) + hoja(52, 22, -10, .9) + hoja(20, 56, 100, .9) : "";
    return h + pts.map(([x, y, sc], i) => f(x, y, sc, i)).join("");
  }

  window.Vinetas = {
    disponibles: Object.keys(D),
    adorno(tipo) {
      if (!flor[tipo]) return "";
      const svg = (cls) => `<svg class="adorno ${cls}" viewBox="0 0 90 90" aria-hidden="true">${ramo(tipo, true)}</svg>`;
      return svg("esq-a") + svg("esq-b");
    },
    separador(tipo) {
      const f = flor[tipo]; if (!f) return "";
      return `<svg class="separador" viewBox="0 0 160 16" aria-hidden="true"><path d="M0 8 H64 M96 8 H160" stroke="${ORO}" stroke-width="1.2"/>${f(80, 8, .9, 0)}${f(68, 8, .5, 1)}${f(92, 8, .5, 1)}</svg>`;
    },
    petalos(tipo) {
      if (tipo !== "rosas") return "";
      let h = ""; for (let i = 0; i < 10; i++) h += `<i style="--x:${(i * 37) % 100}%;--d:${6 + (i * 7) % 6}s;--r:${(i * 53) % 360}deg;animation-delay:-${(i * 1.3).toFixed(1)}s"></i>`;
      return `<div class="petalos" aria-hidden="true">${h}</div>`;
    },
    icono(tipo) {
      const t = String(tipo || "").toLowerCase();
      const g = t.startsWith("libro") ? `<path d="M6 10 Q16 6 24 10 V38 Q16 34 6 38Z M42 10 Q32 6 24 10 V38 Q32 34 42 38Z" fill="#fffdf6" stroke="${TINTA}" stroke-width="2"/>`
        : t.startsWith("pel") ? `<rect x="6" y="16" width="36" height="24" rx="3" fill="${TINTA}"/><path d="M6 10 L42 4 L43 10 L7 16Z" fill="${TINTA}"/><path d="M12 9 l5 6 M22 7 l5 6 M32 6 l5 6" stroke="#fff" stroke-width="2"/>`
        : `<rect x="4" y="12" width="30" height="24" rx="4" fill="${TINTA}"/><path d="M34 20 L44 14 V34 L34 28Z" fill="${TINTA}"/><circle cx="14" cy="24" r="5" fill="#fff" opacity=".4"/>`;
      return `<svg viewBox="0 0 48 48" aria-hidden="true">${g}</svg>`;
    },
    dibujar(img, color) {
      const f = D[img && img.dibujo];
      if (!f) return "";
      return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(img.pie || img.dibujo)}" xmlns="http://www.w3.org/2000/svg">${f(img.datos || [], color || "#555")}</svg>`;
    }
  };
})();
