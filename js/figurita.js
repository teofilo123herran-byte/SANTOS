/*
  Dibuja una figurita de santo en SVG, sin imágenes externas.

  Opciones de "ilustracion" (todas opcionales):
    fondo     color de fondo de la figurita
    manto     color del manto (capa exterior)
    tunica    color de la túnica (ropa de abajo)
    velo      color del velo o capucha; "" o null = sin velo (se ve pelo)
    toca      color de la toca que rodea la cara cuando hay velo (por defecto blanco)
    pelo      color del pelo (si no hay velo)
    barba     color de la barba; null = sin barba
    piel      color de la piel
    corona    "rosas" | "espinas" | "tiara" | "mitra" | "laurel" | null
    atributo  "rosa" | "cruz" | "llaves" | "libro" | "palma" | "lirio" |
              "paloma" | "corazon" | "baculo" | "pluma" | "rosario" | null
*/
(function () {
  let contador = 0;

  function oscurecer(hex, f) {
    const n = parseInt(hex.replace("#", ""), 16);
    const r = Math.round(((n >> 16) & 255) * f);
    const g = Math.round(((n >> 8) & 255) * f);
    const b = Math.round((n & 255) * f);
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  const ROSA = (x, y, s, c) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <circle r="5" fill="${c}"/>
      <path d="M-3 -1 a3 3 0 0 1 6 0 a3 3 0 0 1 -6 0" fill="none" stroke="${oscurecer(c, 0.6)}" stroke-width="1"/>
      <path d="M-1.5 0.5 a1.6 1.6 0 0 1 3 0" fill="none" stroke="${oscurecer(c, 0.6)}" stroke-width="0.9"/>
    </g>`;

  const CORONAS = {
    rosas: () => {
      let s = "";
      const pts = [[-20, -4], [-12, -10], [-4, -13], [4, -13], [12, -10], [20, -4]];
      pts.forEach(([x, y], i) => {
        s += `<ellipse cx="${100 + x + 3}" cy="${78 + y + 3}" rx="4" ry="2" fill="#3f7d3a" transform="rotate(${x} ${100 + x} ${78 + y})"/>`;
        s += ROSA(100 + x, 78 + y, 0.85, i % 2 ? "#e63950" : "#f06a7e");
      });
      return s;
    },
    espinas: () => `<path d="M76 74 q24 -14 48 0" fill="none" stroke="#5a3d1e" stroke-width="3"/>
      <path d="M80 72 l-3 -5 M90 67 l0 -6 M100 66 l1 -6 M110 67 l2 -5 M120 72 l4 -4" stroke="#5a3d1e" stroke-width="1.6"/>`,
    tiara: () => `<path d="M84 70 Q84 36 100 30 Q116 36 116 70 Z" fill="#f2e9d0" stroke="#c9a227" stroke-width="2"/>
      <path d="M85 62 h30 M85 52 h30 M87 42 h26" stroke="#c9a227" stroke-width="3"/>
      <circle cx="100" cy="28" r="3" fill="#c9a227"/>`,
    mitra: () => `<path d="M82 72 L84 40 L100 26 L116 40 L118 72 Z" fill="#f7f2e4" stroke="#c9a227" stroke-width="2"/>
      <path d="M100 28 V72 M84 56 H116" stroke="#c9a227" stroke-width="3"/>`,
    laurel: () => {
      let s = "";
      for (let i = 0; i < 6; i++) {
        s += `<ellipse cx="${80 + i * 3}" cy="${76 - i * 3}" rx="5" ry="2.2" fill="#5f8f3a" transform="rotate(-40 ${80 + i * 3} ${76 - i * 3})"/>`;
        s += `<ellipse cx="${120 - i * 3}" cy="${76 - i * 3}" rx="5" ry="2.2" fill="#5f8f3a" transform="rotate(40 ${120 - i * 3} ${76 - i * 3})"/>`;
      }
      return s;
    }
  };

  // Atributos: se dibujan centrados cerca de las manos (100,170)
  const ATRIBUTOS = {
    rosa: () => `
      <path d="M100 196 C99 182 101 172 100 160" stroke="#3f7d3a" stroke-width="2.5" fill="none"/>
      <ellipse cx="94" cy="180" rx="6" ry="2.6" fill="#3f7d3a" transform="rotate(30 94 180)"/>
      <ellipse cx="106" cy="172" rx="6" ry="2.6" fill="#3f7d3a" transform="rotate(-30 106 172)"/>
      ${ROSA(100, 154, 1.9, "#e63950")}`,
    cruz: () => `<g fill="#7a5230" stroke="#4d331d" stroke-width="1.5">
      <rect x="96" y="132" width="8" height="66" rx="1.5"/><rect x="84" y="146" width="32" height="8" rx="1.5"/></g>`,
    llaves: () => `<g fill="none" stroke-width="4" stroke-linecap="round">
      <g stroke="#d4af37"><circle cx="90" cy="146" r="7"/><path d="M95 151 L116 186 M110 176 l6 -4 M113 181 l5 -3"/></g>
      <g stroke="#b9bfc7"><circle cx="110" cy="146" r="7"/><path d="M105 151 L84 186 M90 176 l-6 -4 M87 181 l-5 -3"/></g></g>`,
    libro: () => `<g transform="rotate(-8 100 168)">
      <rect x="80" y="152" width="40" height="30" rx="2" fill="#7a1f2b" stroke="#4a1018" stroke-width="1.5"/>
      <rect x="83" y="155" width="34" height="24" fill="none" stroke="#d4af37" stroke-width="1.2"/>
      <path d="M100 159 v16 M94 165 h12" stroke="#d4af37" stroke-width="2"/></g>`,
    palma: () => `<g stroke="#3f7d3a" stroke-width="2" fill="none" stroke-linecap="round">
      <path d="M100 198 Q104 160 116 130"/>
      ${[0, 1, 2, 3, 4, 5].map(i => {
        const t = i / 6, x = 100 + 16 * t * t + 2, y = 198 - 68 * t - 4;
        return `<path d="M${x} ${y} q-12 -2 -16 -10"/><path d="M${x} ${y} q10 -6 12 -16"/>`;
      }).join("")}</g>`,
    lirio: () => `<g>
      <path d="M100 198 V140" stroke="#3f7d3a" stroke-width="2.5"/>
      <ellipse cx="94" cy="178" rx="7" ry="2.6" fill="#3f7d3a" transform="rotate(35 94 178)"/>
      ${[142, 156, 170].map(y => `<g fill="#fffdf5" stroke="#c9c0a8" stroke-width="0.8">
        <path d="M100 ${y} q-9 -4 -10 -12 q7 3 10 10 Z"/><path d="M100 ${y} q9 -4 10 -12 q-7 3 -10 10 Z"/>
        <path d="M100 ${y} q-3 -9 0 -15 q3 6 0 15 Z"/></g>`).join("")}</g>`,
    paloma: () => `<g transform="translate(100 140)" fill="#ffffff" stroke="#c8ccd2" stroke-width="1">
      <ellipse cx="0" cy="0" rx="12" ry="6"/><circle cx="12" cy="-4" r="4.5"/>
      <path d="M16 -4 l5 1 l-5 2 Z" fill="#e0a030" stroke="none"/>
      <path d="M-2 -2 Q-14 -24 -24 -16 Q-14 -10 -2 2 Z"/><path d="M2 -2 Q4 -26 16 -24 Q8 -12 4 2 Z"/>
      <path d="M-12 0 l-10 4 l10 2 Z"/></g>`,
    corazon: () => `<g transform="translate(100 160)">
      <path d="M0 14 C-22 0 -16 -16 -6 -14 C-2 -13 0 -10 0 -8 C0 -10 2 -13 6 -14 C16 -16 22 0 0 14 Z" fill="#c1121f" stroke="#7d0b14" stroke-width="1.5"/>
      <path d="M-4 -14 Q0 -26 4 -14" fill="#f4a261"/><path d="M0 -24 l-2 -6 l2 2 l2 -2 Z" fill="#f4a261"/></g>`,
    baculo: () => `<g fill="none" stroke="#c9a227" stroke-width="4" stroke-linecap="round">
      <path d="M112 200 V134 a10 10 0 1 0 -14 -6"/></g>`,
    pluma: () => `<g transform="rotate(25 100 160)">
      <path d="M100 196 Q96 160 104 126 Q112 150 100 196 Z" fill="#f7f7f2" stroke="#b5b5aa" stroke-width="1"/>
      <path d="M100 196 L104 128" stroke="#8d8d82" stroke-width="1"/></g>`,
    rosario: () => `<g fill="#6b4226">
      ${Array.from({ length: 14 }, (_, i) => {
        const a = (i / 14) * Math.PI * 2;
        return `<circle cx="${100 + Math.cos(a) * 12}" cy="${158 + Math.sin(a) * 9}" r="2.2"/>`;
      }).join("")}
      <path d="M100 167 V186 M95 178 H105" stroke="#6b4226" stroke-width="2.5"/></g>`
  };

  function dibujar(santo, opciones) {
    const o = Object.assign({ numero: true, nombre: true }, opciones || {});
    const il = Object.assign({
      fondo: "#3d5a80", manto: "#7a1f2b", tunica: "#e9dfc7", velo: null,
      pelo: "#3b2a1a", barba: null, piel: "#e8c4a0", corona: null, atributo: null
    }, santo.ilustracion || {});
    const id = "f" + (++contador);
    const fondoOsc = oscurecer(il.fondo, 0.55);

    const pelo = il.velo ? "" :
      `<path d="M78 84 Q78 54 100 52 Q122 54 122 84 Q118 70 100 68 Q82 70 78 84 Z" fill="${il.pelo}"/>`;
    const velo = il.velo ? `
      <path d="M74 120 Q70 60 100 52 Q130 60 126 120 L118 120 Q120 74 100 70 Q80 74 82 120 Z" fill="${il.velo}"/>
      <path d="M84 84 Q100 74 116 84" fill="none" stroke="${il.toca || "#f4efe6"}" stroke-width="5"/>
      <path d="M80 86 Q80 122 100 128 Q120 122 120 86 Q118 110 100 112 Q82 110 80 86 Z" fill="${il.toca || "#f4efe6"}"/>` : "";
    const barba = il.barba ?
      `<path d="M84 90 Q86 116 100 120 Q114 116 116 90 Q108 102 100 102 Q92 102 84 90 Z" fill="${il.barba}"/>` : "";

    const nombre = o.nombre ? `
      <rect x="10" y="226" width="180" height="40" rx="6" fill="#fbf6e9" stroke="#c9a227" stroke-width="2"/>
      <text x="100" y="250" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif"
        font-size="${santo.nombre.length > 20 ? 12 : 14}" font-weight="700" fill="#2b2118">${santo.nombre}</text>
      <text x="100" y="261" text-anchor="middle" font-family="Georgia, serif" font-size="8.5" fill="#5a4a38">${santo.vida || ""}</text>` : "";
    const numero = o.numero && santo.numero ? `
      <circle cx="172" cy="28" r="15" fill="#fbf6e9" stroke="#c9a227" stroke-width="2"/>
      <text x="172" y="33" text-anchor="middle" font-family="Georgia, serif" font-size="14" font-weight="700" fill="#2b2118">${santo.numero}</text>` : "";

    return `<svg viewBox="0 0 200 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Figurita de ${santo.nombre}">
  <defs>
    <radialGradient id="${id}-bg" cx="50%" cy="35%" r="75%">
      <stop offset="0" stop-color="${il.fondo}"/><stop offset="1" stop-color="${fondoOsc}"/>
    </radialGradient>
    <radialGradient id="${id}-halo"><stop offset="0.6" stop-color="#ffe9a8"/><stop offset="1" stop-color="#d4a017"/></radialGradient>
    <clipPath id="${id}-clip"><rect x="0" y="0" width="200" height="280" rx="12"/></clipPath>
  </defs>
  <g clip-path="url(#${id}-clip)">
    <rect width="200" height="280" fill="url(#${id}-bg)"/>
    <g opacity="0.12" stroke="#fff" stroke-width="2">
      ${Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return `<line x1="100" y1="86" x2="${100 + Math.cos(a) * 200}" y2="${86 + Math.sin(a) * 200}"/>`;
      }).join("")}
    </g>
    <path d="M30 230 V100 Q30 30 100 30 Q170 30 170 100 V230" fill="none" stroke="#fbf6e9" stroke-opacity="0.35" stroke-width="2"/>
    <circle cx="100" cy="82" r="38" fill="url(#${id}-halo)" opacity="0.95"/>
    <circle cx="100" cy="82" r="38" fill="none" stroke="#b8860b" stroke-width="1.5"/>
    <!-- cuerpo -->
    <path d="M58 232 Q60 140 100 118 Q140 140 142 232 Z" fill="${il.manto}"/>
    <path d="M80 232 Q82 150 100 128 Q118 150 120 232 Z" fill="${il.tunica}"/>
    <path d="M58 232 Q60 140 100 118 Q140 140 142 232" fill="none" stroke="${oscurecer(il.manto, 0.6)}" stroke-width="1.5"/>
    ${velo}
    <!-- cara -->
    ${il.velo ? "" : `<rect x="93" y="104" width="14" height="14" fill="${il.piel}"/>`}
    <ellipse cx="100" cy="88" rx="17" ry="20" fill="${il.piel}"/>
    ${pelo}
    ${barba}
    <path d="M91 88 q3 2 6 0 M103 88 q3 2 6 0" stroke="#3b2a1a" stroke-width="1.4" fill="none" stroke-linecap="round"/>
    <path d="M96 99 q4 2.5 8 0" stroke="#9c5a4a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
    ${il.corona && CORONAS[il.corona] ? CORONAS[il.corona]() : ""}
    <!-- manos y atributo -->
    ${il.atributo && ATRIBUTOS[il.atributo] ? ATRIBUTOS[il.atributo]() : ""}
    <ellipse cx="92" cy="186" rx="7" ry="5" fill="${il.piel}"/>
    <ellipse cx="108" cy="186" rx="7" ry="5" fill="${il.piel}"/>
    ${nombre}
    ${numero}
  </g>
  <rect x="1.5" y="1.5" width="197" height="277" rx="11" fill="none" stroke="#c9a227" stroke-width="3"/>
</svg>`;
  }

  window.Figurita = { dibujar };
})();
