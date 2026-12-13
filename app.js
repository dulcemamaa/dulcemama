/* ==========================================================================
   LÓGICA DE LA TIENDA — Dulce Mamá
   Normalmente no hace falta tocar este archivo: los textos, precios y
   colores están en config.js y productos.js.
   ========================================================================== */
(function () {
  "use strict";

  const T = window.TIENDA, C = window.CATALOGO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clp = n => "$" + Math.round(Number(n) || 0).toLocaleString("es-CL");
  const pad = n => String(n).padStart(2, "0");
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const deIso = s => new Date(s + "T12:00:00");
  const sumarDias = (s, n) => { const d = deIso(s); d.setDate(d.getDate() + n); return iso(d); };
  const hoy = () => iso(new Date());
  const fechaLarga = s => deIso(s).toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
  const fechaCorta = s => deIso(s).toLocaleDateString("es-CL", { day: "numeric", month: "long" });
  const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
  const leer = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };

  /* ------------------------------------------------------------------
     Íconos
     ------------------------------------------------------------------ */
  const I = {
    flecha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    atras: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    adelante: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
    calendario: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/></svg>',
    moto: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6l-3-8H8M15 17l-2-6h4l1 3"/></svg>',
    corazon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    batidor: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14v7M8.5 3.5C6 6 7 12 12 14c5-2 6-8 3.5-10.5-1.6-1.6-5.4-1.6-7 0z"/><path d="M12 3v11"/></svg>',
    hoja: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19l8-8"/></svg>',
    lugar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    reloj: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
    telefono: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    insta: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    bolsa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z"/></svg>',
    torta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h16M5 20v-6h14v6M7 14v-3h10v3M12 11V8"/><path d="M12 8c-1 0-1.5-1-1-2l1-2 1 2c.5 1 0 2-1 2z"/></svg>'
  };

  /* ------------------------------------------------------------------
     Tema (colores y letras desde config.js)
     ------------------------------------------------------------------ */
  function aplicarTema() {
    const t = T.tema || {}, c = t.colores || {}, r = document.documentElement.style;
    const map = { fondo: "--fondo", fondoAlt: "--fondo-alt", tarjeta: "--tarjeta", texto: "--texto", textoSuave: "--texto-suave", acento: "--acento", acentoTexto: "--acento-texto", acentoSuave: "--acento-suave", dorado: "--dorado", linea: "--linea", celeste: "--celeste", morado: "--morado" };
    for (const k in map) if (c[k]) r.setProperty(map[k], c[k]);
    if (t.redondeo) r.setProperty("--r", t.redondeo);
    if (t.fuenteMarca) {
      document.head.appendChild(Object.assign(document.createElement("link"), { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=" + encodeURIComponent(t.fuenteMarca).replace(/%20/g, "+") + "&display=swap" }));
      r.setProperty("--f-marca", `"${t.fuenteMarca}", var(--f-titulos)`);
    }
    const fuentes = [t.fuenteTitulos, t.fuenteTexto].filter(Boolean);
    if (fuentes.length) {
      const fam = fuentes.map(f => "family=" + encodeURIComponent(f).replace(/%20/g, "+") + ":ital,wght@0,400;0,500;0,600;0,700;1,500").join("&");
      const l = document.createElement("link"); l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?" + fam + "&display=swap";
      // si una fuente no tiene cursiva, Google responde error: se pide de nuevo simple
      l.onerror = () => { l.href = "https://fonts.googleapis.com/css2?" + fuentes.map(f => "family=" + encodeURIComponent(f).replace(/%20/g, "+")).join("&") + "&display=swap"; };
      document.head.appendChild(l);
      if (t.fuenteTitulos) r.setProperty("--f-titulos", `"${t.fuenteTitulos}", Georgia, serif`);
      if (t.fuenteTexto) r.setProperty("--f-texto", `"${t.fuenteTexto}", system-ui, -apple-system, "Segoe UI", sans-serif`);
    }
    const m = document.querySelector('meta[name="theme-color"]') || document.head.appendChild(Object.assign(document.createElement("meta"), { name: "theme-color" }));
    m.content = c.fondo || "#FBF6F1";
  }

  /* ------------------------------------------------------------------
     Ilustraciones automáticas (mientras no haya fotos)
     ------------------------------------------------------------------ */
  function hexRgb(h) { h = String(h || "#c98b5a").replace("#", ""); if (h.length === 3) h = h.split("").map(x => x + x).join(""); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function mezclar(h, otro, p) { const a = hexRgb(h), b = hexRgb(otro); return "#" + a.map((v, i) => Math.round(v + (b[i] - v) * p).toString(16).padStart(2, "0")).join(""); }
  const cacheIlus = {};
  function ilustracion(color, forma) {
    const k = color + forma; if (cacheIlus[k]) return cacheIlus[k];
    const c = color || "#C98B5A", fondo = mezclar(c, "#FFFFFF", .84), fondo2 = mezclar(c, "#FFFFFF", .72), osc = mezclar(c, "#000000", .28);
    const crema = "#FFF8EF", crema2 = "#F2E2CB", masa = "#D8A15E", masaOsc = "#B57B3E";
    const plato = `<ellipse cx="200" cy="304" rx="168" ry="34" fill="${mezclar(c, "#000", .5)}" opacity=".08"/><ellipse cx="200" cy="296" rx="162" ry="30" fill="#FFFFFF"/><ellipse cx="200" cy="294" rx="140" ry="22" fill="#FBF7F2"/>`;
    const capa = (y, h, col) => `<path d="M90 ${y} a110 22 0 0 0 220 0 v${h} a110 22 0 0 1 -220 0z" fill="${col}"/>`;
    let cuerpo = "";
    if (forma === "cheesecake") {
      cuerpo = `${plato}<path d="M90 200 v78 a110 22 0 0 0 220 0 v-78z" fill="#F7EBD8"/>${capa(262, 16, "#C88E55")}
        <ellipse cx="200" cy="200" rx="110" ry="22" fill="${c}"/>
        ${[110, 150, 205, 250, 292].map((x, i) => `<rect x="${x - 7}" y="203" width="14" height="${18 + (i % 3) * 12}" rx="7" fill="${c}"/>`).join("")}
        ${[[160, 196], [200, 190], [240, 198], [184, 206], [222, 207], [140, 203], [262, 204]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="${osc}"/><circle cx="${x - 3}" cy="${y - 3}" r="2.5" fill="#fff" opacity=".5"/>`).join("")}`;
    } else if (forma === "tarta" || forma === "kuchen") {
      const borde = Array.from({ length: 22 }, (_, i) => { const a = Math.PI * 2 * i / 22; return `<circle cx="${200 + 116 * Math.cos(a)}" cy="${228 + 25 * Math.sin(a)}" r="11" fill="${masa}"/>`; }).join("");
      const arriba = forma === "kuchen"
        ? Array.from({ length: 9 }, (_, i) => { const x = 128 + i * 18; return `<path d="M${x} 236 q9 -16 18 0" fill="none" stroke="${osc}" stroke-width="7" stroke-linecap="round"/>`; }).join("") + [[150, 222], [190, 218], [235, 224], [175, 238], [255, 236]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${masaOsc}"/>`).join("")
        : Array.from({ length: 12 }, (_, i) => { const a = Math.PI * 2 * i / 12; return `<circle cx="${200 + 70 * Math.cos(a)}" cy="${226 + 14 * Math.sin(a)}" r="12" fill="${crema}"/><circle cx="${200 + 70 * Math.cos(a) - 3}" cy="${222 + 14 * Math.sin(a)}" r="5" fill="#fff"/>`; }).join("") + `<circle cx="200" cy="224" r="14" fill="${crema}"/>`;
      cuerpo = `${plato}<path d="M84 228 v44 a116 25 0 0 0 232 0 v-44z" fill="${masaOsc}"/><path d="M84 238 v6 a116 25 0 0 0 232 0 v-6 a116 25 0 0 1 -232 0z" fill="${masa}" opacity=".6"/>${borde}
        <ellipse cx="200" cy="228" rx="104" ry="20" fill="${c}"/>${arriba}`;
    } else if (forma === "rollo") {
      cuerpo = `${plato}<rect x="78" y="186" width="220" height="96" rx="48" fill="${c}"/><rect x="78" y="186" width="220" height="40" rx="20" fill="#fff" opacity=".12"/>
        <circle cx="296" cy="234" r="48" fill="${crema2}"/><circle cx="296" cy="234" r="48" fill="none" stroke="${c}" stroke-width="6"/>
        <path d="M296 234 m0 -8 a8 8 0 1 1 -8 8 a16 16 0 1 1 16 16 a24 24 0 1 1 -24 -24 a32 32 0 1 1 32 32" fill="none" stroke="${osc}" stroke-width="6" stroke-linecap="round"/>
        ${Array.from({ length: 26 }, (_, i) => `<rect x="${92 + (i * 37) % 190}" y="${192 + (i * 23) % 34}" width="6" height="2.5" rx="1" fill="#fff" transform="rotate(${(i * 47) % 180} ${95 + (i * 37) % 190} ${193 + (i * 23) % 34})"/>`).join("")}`;
    } else if (forma === "placa") {
      let p = ""; const filas = [[214, 6, 30], [240, 7, 33], [268, 7, 36]];
      filas.forEach(([y, n, w], fi) => { const tot = n * (w + 6); for (let i = 0; i < n; i++) { const x = 200 - tot / 2 + i * (w + 6); p += `<rect x="${x}" y="${y}" width="${w}" height="${20 + fi * 2}" rx="4" fill="${c}"/><rect x="${x}" y="${y}" width="${w}" height="7" rx="3.5" fill="${crema}"/><circle cx="${x + w / 2}" cy="${y + 3}" r="3" fill="${osc}"/>`; } });
      cuerpo = `<path d="M64 300 L336 300 L312 200 L88 200 Z" fill="${mezclar(c, "#000", .5)}" opacity=".08" transform="translate(0 8)"/><path d="M60 298 L340 298 L314 200 L86 200 Z" fill="#fff"/><path d="M60 298 L340 298 L340 306 L60 306 Z" fill="#EEE3D6"/>${p}`;
    } else {
      cuerpo = `${plato}<path d="M90 172 v112 a110 22 0 0 0 220 0 v-112z" fill="${c}"/>${capa(206, 11, crema)}${capa(244, 11, crema)}
        <path d="M90 172 v112 a110 22 0 0 0 30 18 v-112 a110 22 0 0 1 -30 -18z" fill="#fff" opacity=".12"/>
        <ellipse cx="200" cy="172" rx="110" ry="22" fill="${crema}"/>
        ${Array.from({ length: 10 }, (_, i) => { const a = Math.PI * 2 * i / 10; const x = 200 + 88 * Math.cos(a), y = 172 + 15 * Math.sin(a); return `<circle cx="${x}" cy="${y - 4}" r="9" fill="#fff"/><circle cx="${x}" cy="${y - 9}" r="4.5" fill="${osc}"/>`; }).join("")}
        <circle cx="200" cy="168" r="14" fill="${osc}"/><circle cx="196" cy="164" r="4" fill="#fff" opacity=".5"/>`;
    }
    const puntos = [[56, 70, 5], [340, 96, 7], [318, 46, 4], [74, 138, 3], [348, 168, 4], [40, 250, 4]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".35"/>`).join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice"><rect width="400" height="400" fill="${fondo}"/><circle cx="200" cy="200" r="152" fill="${fondo2}" opacity=".7"/>${puntos}${cuerpo}</svg>`;
    return (cacheIlus[k] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg));
  }
  // <div class="foto"> con foto real o ilustración si falta
  function foto(o, alt, clase = "") {
    const ilus = ilustracion(o.color, o.forma);
    const src = o.imagen || ilus;
    return `<div class="foto ${clase}"><img src="${esc(src)}" alt="${esc(alt || "")}" loading="lazy" decoding="async" data-color="${esc(o.color || "")}" data-forma="${esc(o.forma || "")}"></div>`;
  }
  document.addEventListener("error", e => { const im = e.target; if (im.tagName === "IMG" && im.dataset.forma !== undefined && !im.dataset.cayo) { im.dataset.cayo = "1"; im.src = ilustracion(im.dataset.color, im.dataset.forma); } }, true);

  /* ------------------------------------------------------------------
     Catálogo: ayudas
     ------------------------------------------------------------------ */
  const prod = id => C.productos.find(p => p.id === id);
  const cat = id => C.categorias.find(c => c.id === id);
  const prodsDe = cid => C.productos.filter(p => p.categoria === cid);
  const desde = p => Math.min(...p.opciones.map(o => o.precio));
  const esPersonas = p => /persona/i.test(p.opcionTitulo || "") || p.opciones.some(o => /persona/i.test(o.nombre));
  function tarjetaProducto(p) {
    const varios = p.opciones.length > 1, agot = p.disponible === false;
    const tam = varios ? (esPersonas(p) ? p.opciones.map(o => (o.nombre.match(/\d+/) || [o.nombre])[0]).join(" · ") + " personas" : p.opciones.length + " opciones") : "";
    return `<a class="tarjeta-producto ${agot ? "agotado" : ""}" href="#/producto/${esc(p.id)}">
      <div style="position:relative">${foto(p, p.nombre)}${agot ? '<span class="etiqueta agotado">Agotado</span>' : p.etiqueta ? `<span class="etiqueta">${esc(p.etiqueta)}</span>` : ""}</div>
      <div class="info">
        <h3>${esc(p.nombre)}</h3>
        <p>${esc(p.descripcion)}</p>
        ${tam ? `<span class="tamanos">${esc(tam)}</span>` : ""}
        <div class="precio"><span>${varios ? "<small>desde</small> " : ""}<b>${clp(desde(p))}</b></span><span class="enlace">Ver ${I.flecha.replace('aria-hidden="true"', 'aria-hidden="true" width="16" height="16" style="fill:none;stroke:currentColor;stroke-width:2;width:16px;height:16px"')}</span></div>
      </div></a>`;
  }

  /* ------------------------------------------------------------------
     Conexión con la planilla (o "modo prueba" en este aparato)
     ------------------------------------------------------------------ */
  const API = {
    remoto: !!(T.pedidos && T.pedidos.googleScript),
    async get(params) { const r = await fetch(T.pedidos.googleScript + "?" + new URLSearchParams(params)); return r.json(); },
    async post(body) { const r = await fetch(T.pedidos.googleScript, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(body) }); return r.json(); },
    demoHoy() { const d = leer("dm-demo-hoy", null); return d && d.fecha === hoy() ? d.items : ((T.disponibleHoy || {}).ejemplo || []); },
    async hoy() { if (this.remoto) { const j = await this.get({ accion: "hoy" }); return j.ok ? j.items : []; } return this.demoHoy(); },
    async enviarPedido(p) {
      if (this.remoto) return this.post({ accion: "pedido", pedido: p });
      const items = this.demoHoy().map(x => Object.assign({}, x));
      // igual que la planilla: cada línea "para hoy" dice qué filas de stock usa
      const usos = p.items.filter(i => i.hoy).flatMap(i => i.stock || [{ id: i.id, opcion: i.opcionNombre, cant: i.cant }]);
      for (const u of usos) { const s = items.find(x => x.id === u.id && x.opcion === u.opcion); if (!s || s.stock < u.cant) return { ok: false, error: "stock" }; s.stock -= u.cant; }
      guardar("dm-demo-hoy", { fecha: hoy(), items });
      const l = leer("dm-demo-pedidos", []); l.unshift(Object.assign({}, p, { estado: "Nuevo" })); guardar("dm-demo-pedidos", l.slice(0, 200));
      return { ok: true };
    },
    async pedidos(clave) { if (this.remoto) return this.post({ accion: "pedidos", clave }); return { ok: true, pedidos: leer("dm-demo-pedidos", []) }; },
    async estado(clave, codigo, estado) {
      if (this.remoto) return this.post({ accion: "estado", clave, codigo, estado });
      const l = leer("dm-demo-pedidos", []), p = l.find(x => x.codigo === codigo); if (p) p.estado = estado; guardar("dm-demo-pedidos", l); return { ok: true };
    },
    async guardarHoy(clave, items) { if (this.remoto) return this.post({ accion: "stock", clave, items }); guardar("dm-demo-hoy", { fecha: hoy(), items }); return { ok: true }; }
  };

  /* ------------------------------------------------------------------
     Disponible hoy: stock de productos ya hechos
     ------------------------------------------------------------------ */
  const DH = T.disponibleHoy || { activo: false };
  let HOY = null; // null = cargando; [] = nada hoy
  /* Cada fila del stock de hoy tiene una "clave": id|opción. Las cajas ya armadas guardan
     sus sabores en la opción: "Caja de 3 | Chocolate ×2, Dulce Mamá". */
  const SEP = " | ";
  const sabNom = s => (s && s.nombre) || String(s);
  function normalizarHoy(items) {
    return (items || []).map(x => {
      const p = prod(x.id); if (!p) return null;
      const raw = String(x.opcion || ""), i = raw.indexOf(SEP), opNom = i < 0 ? raw : raw.slice(0, i), sab = i < 0 ? "" : raw.slice(i + SEP.length);
      const op = p.opciones.findIndex(o => o.nombre === opNom);
      if (op < 0 || !(+x.stock > 0) || (p.sabores && !sab)) return null;   // una caja sin sabores definidos no se muestra
      return { id: p.id, op, stock: Math.floor(+x.stock), clave: p.id + "|" + raw, opcion: raw, sab };
    }).filter(Boolean);
  }
  const hoyClave = k => (HOY || []).find(x => x.clave === k);
  // cuánto usa cada línea del carrito de cada fila de stock (una caja armada con pasteles de hoy usa 3 pasteles)
  const usoLinea = l => !l.hoy ? [] : l.usa ? l.usa.map(u => [u.clave, u.cant * l.cant]) : [[l.clave, l.cant]];
  const enCarritoClave = k => carrito.reduce((a, l) => a + usoLinea(l).filter(([c]) => c === k).reduce((s, [, n]) => s + n, 0), 0);
  const quedanClave = k => { const s = hoyClave(k); return s ? Math.max(0, s.stock - enCarritoClave(k)) : 0; };
  const puedeMasHoy = l => l.usa ? l.usa.every(u => quedanClave(u.clave) >= u.cant) : quedanClave(l.clave) > 0;
  // filas de stock que descuenta una línea del pedido (las revisa y descuenta la planilla)
  const stockLinea = l => !l.hoy ? undefined : l.usa
    ? l.usa.map(u => ({ id: u.id, opcion: u.opcion, cant: u.cant * l.cant }))
    : [{ id: l.id, opcion: (l.clave || "").slice(l.id.length + 1) || prod(l.id).opciones[l.op].nombre, cant: l.cant }];
  const hayHoy = () => DH.activo && HOY && HOY.length > 0;
  // Caja con sabores: ¿alcanzan los pasteles de hoy para armar al menos una?
  const claveSabor = s => { const x = (HOY || []).find(h => h.id === s.id); return x ? x.clave : ""; };
  const armableHoy = p => !!(p && p.sabores && DH.activo && HOY && p.disponible !== false &&
    p.sabores.opciones.reduce((a, s) => a + (claveSabor(s) ? quedanClave(claveSabor(s)) : 0), 0) >= p.sabores.cantidad);
  function cargarHoy() {
    if (!DH.activo) { HOY = []; return; }
    API.hoy().then(items => {
      HOY = normalizarHoy(items);
      // ajustar el carrito si se agotó algo
      let cambio = false;
      carrito = carrito.filter(l => {
        if (!l.hoy) return true;
        const usos = l.usa ? l.usa : [{ clave: l.clave, cant: 1 }];
        if (usos.some(u => !hoyClave(u.clave))) { cambio = true; return false; }
        const max = Math.min(...usos.map(u => Math.floor(hoyClave(u.clave).stock / u.cant)));
        if (max < 1) { cambio = true; return false; }
        if (l.cant > max) { l.cant = max; cambio = true; }
        return true;
      });
      if (cambio) { guardarCarrito(); aviso("Algunos productos para hoy se agotaron y se quitaron de tu pedido"); }
      menuHoy();
      const r = location.hash.replace(/^#\/?/, "").split("/")[0];
      if (["", "hoy", "catalogo", "producto"].includes(r)) ruta(true);
      else if (r === "checkout" && $("#form-co")) { pintarCal(); pintarHoras(); pintarResumen(); }
    }).catch(() => { HOY = []; menuHoy(); });
  }
  // "Disponible hoy" siempre está en el menú; el punto verde se enciende solo cuando hay productos listos.
  function menuHoy() { const m = $("#menu-hoy"); if (!m) return; m.hidden = !(T.disponibleHoy && T.disponibleHoy.activo); m.classList.toggle("sin-stock", !hayHoy()); }
  function tarjetaHoy(x) {
    const p = prod(x.id), o = p.opciones[x.op], q = quedanClave(x.clave);
    return `<div class="tarjeta-producto tarjeta-hoy">
      <a href="#/producto/${esc(p.id)}" style="position:relative;display:block" tabindex="-1">${foto(p, p.nombre)}<span class="etiqueta hoy">Listo hoy</span></a>
      <div class="info">
        <h3><a href="#/producto/${esc(p.id)}" style="text-decoration:none">${esc(p.nombre)}</a></h3>
        ${x.sab ? `<span class="tamanos">${esc(x.sab)}</span>` : p.opciones.length > 1 ? `<span class="tamanos">${esc(o.nombre)}</span>` : ""}
        <div class="precio"><b>${clp(o.precio)}</b><span class="quedan ${x.stock <= 1 ? "ultimo" : ""}">${x.stock === 1 ? "¡Último!" : `Quedan ${x.stock}`}</span></div>
        <button type="button" class="boton ancho chico" data-hoy-add="${esc(x.clave)}" ${q ? "" : "disabled"}>${q ? `${I.bolsa}Agregar para hoy` : "Ya está en tu pedido"}</button>
      </div></div>`;
  }
  // Tarjeta para armar una caja con los pasteles que hay hoy
  function tarjetaArmar(p) {
    return `<div class="tarjeta-producto tarjeta-hoy">
      <a href="#/producto/${esc(p.id)}/hoy" style="position:relative;display:block" tabindex="-1">${foto(p, p.nombre)}<span class="etiqueta hoy">Ármala hoy</span></a>
      <div class="info">
        <h3><a href="#/producto/${esc(p.id)}/hoy" style="text-decoration:none">${esc(p.nombre)}</a></h3>
        <span class="tamanos">Elige ${p.sabores.cantidad} de los pasteles listos hoy</span>
        <div class="precio"><b>${clp(p.opciones[0].precio)}</b></div>
        <a class="boton ancho chico" href="#/producto/${esc(p.id)}/hoy">${I.bolsa}Armar mi caja</a>
      </div></div>`;
  }
  const tarjetasHoy = () => (HOY || []).map(tarjetaHoy).concat(C.productos.filter(armableHoy).map(tarjetaArmar));
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-hoy-add]"); if (!b || b.disabled) return;
    const x = hoyClave(b.dataset.hoyAdd); if (!x) return; const p = prod(x.id);
    if (!quedanClave(x.clave)) return;
    agregar(x.id, x.op, 1, x.sab ? "Sabores: " + x.sab : "", true, { clave: x.clave });
    aviso(`${p.nombre} agregado para hoy`, "Ver pedido", abrirCarrito);
    const r = location.hash.replace(/^#\/?/, "").split("/")[0];
    if (["", "hoy", "producto"].includes(r)) ruta(true);
  });

  /* ------------------------------------------------------------------
     Carrito
     ------------------------------------------------------------------ */
  let carrito = leer("dm-carrito", []).filter(l => prod(l.id) && prod(l.id).opciones[l.op]);
  carrito.forEach(l => { if (l.hoy && !l.clave && !l.usa) l.clave = l.id + "|" + prod(l.id).opciones[l.op].nombre; }); // carritos guardados antes
  const guardarCarrito = () => {
    guardar("dm-carrito", carrito); pintarContador(); pintarCarrito(); pintarBarraMovil();
    if ($("#form-co") && !enviando) ruta(true); // si cambia el carrito estando en el checkout, actualizarlo
  };
  const precioLinea = l => prod(l.id).opciones[l.op].precio * l.cant;
  const subtotal = () => carrito.reduce((a, l) => a + precioLinea(l), 0);
  const unidades = () => carrito.reduce((a, l) => a + l.cant, 0);
  // extra.clave = fila de stock de hoy · extra.usa = filas que usa una caja armada con pasteles de hoy
  function agregar(id, op, cant, mensaje, paraHoy, extra = {}) {
    const m = (mensaje || "").trim(), h = !!paraHoy;
    if (h && !extra.clave && !extra.usa) extra.clave = id + "|" + prod(id).opciones[op].nombre;
    const ex = carrito.find(l => l.id === id && l.op === op && (l.mensaje || "") === m && !!l.hoy === h && (l.clave || "") === (extra.clave || "") && !!l.usa === !!extra.usa);
    if (ex) ex.cant += cant; else carrito.push(Object.assign({ id, op, cant, mensaje: m, hoy: h }, h && extra.clave ? { clave: extra.clave } : {}, h && extra.usa ? { usa: extra.usa } : {}));
    guardarCarrito();
    const b = $("#contador"); b.classList.remove("salta"); void b.offsetWidth; b.classList.add("salta");
  }
  function pintarContador() { const n = unidades(), b = $("#contador"); b.hidden = !n; b.textContent = n; $("#abrir-carrito").setAttribute("aria-label", n ? `Abrir carrito, ${n} producto${n > 1 ? "s" : ""}` : "Abrir carrito"); }
  function detalleLinea(l) { const p = prod(l.id), o = p.opciones[l.op], m = l.mensaje || ""; return (p.opciones.length > 1 ? o.nombre : "") + (m ? `${p.opciones.length > 1 ? " · " : ""}${/^Sabores:/.test(m) ? m : "“" + m + "”"}` : ""); }
  function pintarCarrito() {
    const cuerpo = $("#carrito-cuerpo"), pie = $("#carrito-pie");
    if (!carrito.length) {
      cuerpo.innerHTML = `<div class="vacio">${I.torta}<b>Tu pedido está vacío</b><span>Elige una torta o un pastel del catálogo para empezar.</span><a class="boton" href="#/catalogo" data-cerrar>Ver catálogo</a></div>`;
      pie.hidden = true; return;
    }
    pie.hidden = false;
    cuerpo.innerHTML = carrito.map((l, i) => { const p = prod(l.id); return `<div class="linea-carrito">
      ${foto(p, "")}
      <div><h3>${esc(p.nombre)}</h3><div class="detalle">${l.hoy ? '<span class="pill-hoy">Para hoy</span> ' : ""}${esc(detalleLinea(l))}</div>
      <div class="abajo"><div class="cantidad chica"><button type="button" data-menos="${i}" aria-label="Quitar uno">−</button><output class="num">${l.cant}</output><button type="button" data-mas="${i}" aria-label="Agregar uno" ${l.hoy && !puedeMasHoy(l) ? "disabled" : ""}>+</button></div><b>${clp(precioLinea(l))}</b></div>
      <button type="button" class="quitar" data-quitar="${i}">Quitar</button></div></div>`; }).join("");
    pie.innerHTML = `<div class="total-linea grande"><span>Subtotal</span><span>${clp(subtotal())}</span></div>
      <p class="letra-chica" style="text-align:left;margin-top:-6px">El delivery, la fecha y la forma de pago se eligen en el siguiente paso.</p>
      <a class="boton ancho" href="#/checkout" data-cerrar>Continuar con la reserva ${I.flecha}</a>`;
  }
  function abrirCarrito() { $("#aviso").hidden = true; pintarCarrito(); $("#capa-carrito").hidden = false; document.body.style.overflow = "hidden"; setTimeout(() => $("#capa-carrito [data-cerrar]").focus(), 50); }
  function cerrarCarrito() { $("#capa-carrito").hidden = true; document.body.style.overflow = ""; }
  $("#abrir-carrito").addEventListener("click", abrirCarrito);
  $("#capa-carrito").addEventListener("click", e => {
    if (e.target.id === "capa-carrito" || e.target.closest("[data-cerrar]")) { cerrarCarrito(); return; }
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.mas != null) { const l = carrito[+b.dataset.mas]; if (l.hoy && !puedeMasHoy(l)) return; l.cant++; guardarCarrito(); }
    else if (b.dataset.menos != null) { const l = carrito[+b.dataset.menos]; if (l.cant > 1) l.cant--; else carrito.splice(+b.dataset.menos, 1); guardarCarrito(); }
    else if (b.dataset.quitar != null) { carrito.splice(+b.dataset.quitar, 1); guardarCarrito(); }
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && !$("#capa-carrito").hidden) cerrarCarrito(); });

  // barra fija "Ver pedido" en celular
  const barra = document.body.appendChild(Object.assign(document.createElement("div"), { className: "barra-movil", hidden: true }));
  function pintarBarraMovil() {
    const ruta = location.hash.replace(/^#\/?/, "").split("/")[0];
    const mostrar = carrito.length && ["catalogo", "producto", "hoy", ""].includes(ruta);
    barra.hidden = !mostrar; document.body.classList.toggle("con-barra", !!mostrar);
    if (mostrar) barra.innerHTML = `<button class="boton" type="button">${I.bolsa}<span style="margin-right:auto">Ver pedido (${unidades()})</span><span class="num">${clp(subtotal())}</span></button>`;
  }
  barra.addEventListener("click", abrirCarrito);

  /* ------------------------------------------------------------------
     Aviso flotante
     ------------------------------------------------------------------ */
  function aviso(texto, accion, fn) {
    const el = $("#aviso");
    el.innerHTML = `<span>${esc(texto)}</span>${accion ? `<button type="button">${esc(accion)}</button>` : ""}`;
    el.hidden = false;
    if (accion) el.querySelector("button").onclick = () => { el.hidden = true; fn(); };
    clearTimeout(aviso.t); aviso.t = setTimeout(() => el.hidden = true, 3600);
  }

  /* ------------------------------------------------------------------
     Cabecera, menú y pie
     ------------------------------------------------------------------ */
  const N = T.negocio;
  const EV = T.eventos || { activo: false };
  if (EV.activo) { const m = $("#menu-eventos"); if (m) { m.hidden = false; m.textContent = EV.menu || "Eventos"; } }
  // Temporada navideña: entre navidad.desde y navidad.hasta (mes-día), se repite cada año
  const NV = T.navidad || {};
  const esNavidad = (() => { if (!NV.activo || !NV.desde || !NV.hasta) return false; const md = hoy().slice(5);
    return NV.desde <= NV.hasta ? md >= NV.desde && md <= NV.hasta : md >= NV.desde || md <= NV.hasta; })();
  document.documentElement.classList.toggle("navidad", esNavidad);
  const LG = T.logo || {}, logoSrc = (esNavidad && LG.navidad) || LG.normal || "";
  const marca = () => logoSrc ? `<img class="logo-koala" src="${esc(logoSrc)}" alt="" width="52" height="56">` : `<span class="logo-marca">${I.torta}</span>`;
  if (logoSrc) { const ic = document.querySelector('link[rel="icon"]'); if (ic) ic.href = logoSrc.replace(/\.webp$/, "-icono.png"); }
  if (esNavidad && NV.saludo) {
    const b = document.createElement("div"); b.className = "franja-navidad";
    b.innerHTML = `<div class="contenedor"><span aria-hidden="true">❄</span> ${esc(NV.saludo)} <span aria-hidden="true">❄</span></div>`;
    document.body.insertBefore(b, $("#cabecera"));
  }
  $("#logo").innerHTML = `${marca()}<span class="logo-texto"><b>${esc(N.nombre)}</b>${N.lema ? `<small>${esc(N.lema)}</small>` : ""}</span>`;
  $("#logo").setAttribute("aria-label", N.nombre + ", inicio");
  $("#boton-menu").addEventListener("click", () => { const m = $("#menu"), a = !m.classList.contains("abierto"); m.classList.toggle("abierto", a); $("#boton-menu").setAttribute("aria-expanded", a); });
  $("#menu").addEventListener("click", e => { if (e.target.closest("a")) { $("#menu").classList.remove("abierto"); $("#boton-menu").setAttribute("aria-expanded", "false"); } });
  window.addEventListener("scroll", () => $("#cabecera").classList.toggle("con-borde", scrollY > 8), { passive: true });
  // En modo simulación los mensajes "a la pastelería" van al número de prueba, no al real.
  const prueba = () => leer("dm-prueba", null);
  const numeroNegocio = () => (prueba() && prueba().negocio) || String(N.whatsapp).replace(/\D/g, "");
  const linkWsp = txt => `https://wa.me/${numeroNegocio()}${txt ? "?text=" + encodeURIComponent(txt) : ""}`;

  $("#pie").innerHTML = `<div class="contenedor"><div class="pie-in">
    <div><a href="#/" class="logo" style="margin:0">${marca()}<span class="logo-texto"><b>${esc(N.nombre)}</b>${N.lema ? `<small>${esc(N.lema)}</small>` : ""}</span></a>
      <p class="bajada">Hecho a mano y con reserva. Preparamos cada pedido para ti.</p></div>
    <div><h4>Navegar</h4><ul><li><a href="#/catalogo">Catálogo</a></li>${EV.activo ? `<li><a href="#/eventos">${esc(EV.menu || "Eventos")}</a></li>` : ""}<li><a href="#/nosotros">Nosotros</a></li><li><a href="#/ubicacion">Ubicación</a></li><li><a href="#/checkout">Mi pedido</a></li></ul></div>
    <div><h4>Contacto</h4><ul>
      <li><a href="${linkWsp()}" target="_blank" rel="noopener">WhatsApp ${esc(N.telefono)}</a></li>
      ${N.instagram ? `<li><a href="https://instagram.com/${esc(N.instagram)}" target="_blank" rel="noopener">@${esc(N.instagram)}</a></li>` : ""}
      ${N.email ? `<li><a href="mailto:${esc(N.email)}">${esc(N.email)}</a></li>` : ""}
      <li>${esc(N.direccion)}</li></ul></div>
    <div><h4>Horario</h4><div class="horario">${N.horario.map(([d, h]) => `<div><span>${esc(d)}</span><span>${esc(h)}</span></div>`).join("")}</div></div>
  </div><div class="pie-final"><span>© ${new Date().getFullYear()} ${esc(N.nombre)}</span><span>Reservas con ${T.reservas.diasAnticipacion} días de anticipación</span></div></div>`;

  // Botón flotante de WhatsApp (se oculta al finalizar la reserva)
  document.body.insertAdjacentHTML("beforeend", `<a class="wsp-flotante" href="${linkWsp("¡Hola! Tengo una consulta")}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${I.whatsapp}</a>`);

  /* ------------------------------------------------------------------
     Bloques reutilizables
     ------------------------------------------------------------------ */
  function bloqueNosotros(completo) {
    const n = T.nosotros, ic = [I.batidor, I.hoja, I.corazon];
    const img = n.imagen ? { imagen: n.imagen } : { color: T.tema.colores.dorado, forma: "torta" };
    return `<section class="seccion ${completo ? "" : "alt"}" id="nosotros"><div class="contenedor nosotros-in">
      ${foto(img, "Nuestra cocina")}
      <div class="nosotros-texto"><span class="sobretitulo">Acerca de nosotros</span>
        <${completo ? "h1" : "h2"} class="titulo-seccion">${esc(n.titulo)}</${completo ? "h1" : "h2"}>
        ${(completo ? n.parrafos : n.parrafos.slice(0, 2)).map(p => `<p>${esc(p)}</p>`).join("")}
        <div class="destacados">${n.destacados.map(([t, d], i) => `<div class="destacado"><span class="sello-icono">${ic[i % 3]}</span><div><b>${esc(t)}</b><span>${esc(d)}</span></div></div>`).join("")}</div>
        ${completo ? "" : `<p style="margin-top:28px"><a class="enlace" href="#/nosotros">Conoce nuestra historia ${I.flecha.replace("<svg", '<svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</a></p>`}
      </div></div></section>`;
  }
  // Invitación a seguir en Instagram y escribir por WhatsApp
  function bloqueRedes() {
    const ig = N.instagram ? `https://instagram.com/${encodeURIComponent(N.instagram)}` : "";
    const fotos = C.productos.filter(p => p.imagen).slice(0, 40);
    const elegidas = ["torta-dulce-mama", "cheesecake-frambuesa", "pie-limon", "torta-chocolate", "tartaleta-mixta", "cheesecake-individual-berries"].map(prod).filter(p => p && p.imagen);
    const muestra = (elegidas.length >= 6 ? elegidas : fotos).slice(0, 6);
    return `<section class="seccion redes"><div class="contenedor redes-in">
      <div class="redes-texto">
        <img class="redes-koala" src="${esc(logoSrc)}" alt="" loading="lazy" width="120" height="130">
        <span class="sobretitulo">Síguenos y conversemos</span>
        <h2 class="titulo-seccion">Mira lo último que sale del horno</h2>
        <p class="bajada">En Instagram mostramos lo que vamos preparando, novedades y sabores de temporada. Si tienes dudas o quieres algo especial, escríbenos por WhatsApp.</p>
        <div class="redes-botones">
          ${ig ? `<a class="boton instagram" href="${ig}" target="_blank" rel="noopener">${I.insta}Seguir a @${esc(N.instagram)}</a>` : ""}
          <a class="boton whatsapp" href="${linkWsp("¡Hola! Tengo una consulta")}" target="_blank" rel="noopener">${I.whatsapp}Escribir por WhatsApp</a>
        </div>
      </div>
      ${ig ? `<a class="redes-mosaico" href="${ig}" target="_blank" rel="noopener" aria-label="Ver más fotos en Instagram @${esc(N.instagram)}">
        ${muestra.map(p => `<img src="${esc(p.imagen)}" alt="" loading="lazy">`).join("")}
        <span class="redes-sello">${I.insta}@${esc(N.instagram)}</span></a>` : ""}
    </div></section>`;
  }
  function bloqueUbicacion(completo) {
    const tag = completo ? "h1" : "h2";
    return `<section class="seccion" id="ubicacion"><div class="contenedor">
      <div class="cabeza-seccion"><div><span class="sobretitulo">Ubicación</span><${tag} class="titulo-seccion">Ven a retirar tu pedido</${tag}>
      <p class="bajada">${esc(T.entrega.delivery.activo ? "También hacemos delivery: escribes tu dirección y el valor se calcula solo al hacer la reserva." : "Retira tu pedido en nuestro local.")}</p></div></div>
      <div class="ubicacion-in">
        <div class="datos-contacto">
          <div class="dato"><span class="sello-icono">${I.lugar}</span><div><b>Dirección</b><a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(N.mapa || N.direccion)}" target="_blank" rel="noopener">${esc(N.direccion)}</a></div></div>
          <div class="dato"><span class="sello-icono">${I.reloj}</span><div style="flex:1"><b>Horario</b><div class="horario">${N.horario.map(([d, h]) => `<div><span>${esc(d)}</span><span>${esc(h)}</span></div>`).join("")}</div></div></div>
          <div class="dato"><span class="sello-icono">${I.telefono}</span><div><b>WhatsApp</b><a href="${linkWsp("Hola! Tengo una consulta")}" target="_blank" rel="noopener">${esc(N.telefono)}</a></div></div>
          ${N.instagram ? `<div class="dato"><span class="sello-icono">${I.insta}</span><div><b>Instagram</b><a href="https://instagram.com/${esc(N.instagram)}" target="_blank" rel="noopener">@${esc(N.instagram)}</a></div></div>` : ""}
        </div>
        <div class="mapa"><iframe title="Mapa de ${esc(N.nombre)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(N.mapa || N.direccion)}&output=embed"></iframe></div>
      </div></div></section>`;
  }

  /* ------------------------------------------------------------------
     Páginas
     ------------------------------------------------------------------ */
  function paginaInicio() {
    const h = T.inicio, dest = C.productos.filter(p => p.destacado && p.disponible !== false);
    const portadaImg = h.imagen ? { imagen: h.imagen } : (C.productos.find(p => p.destacado) || C.productos[0]);
    const titulo = esc(h.titulo).replace(/(mejores momentos|hechos en casa)/i, "<em>$1</em>");
    return `
    <section class="portada"><div class="contenedor portada-in">
      <div>
        ${h.etiqueta ? `<span class="chip-etiqueta"><i></i>${esc(h.etiqueta)}</span>` : ""}
        <h1>${titulo}</h1>
        <p class="bajada">${esc(h.subtitulo)}</p>
        <div class="portada-acciones"><a class="boton" href="#/catalogo">${esc(h.boton)} ${I.flecha}</a><a class="boton secundario" href="#como-reservar" data-ancla>Cómo reservar</a></div>
        <div class="portada-datos">
          <div><b class="num">${C.productos.length}</b><span>Productos para elegir</span></div>
          <div><b class="num">8–40</b><span>Personas por torta</span></div>
          <div><b>${T.entrega.delivery.activo ? "Retiro y delivery" : "Retiro"}</b><span>Tú eliges</span></div>
        </div>
      </div>
      <div class="portada-imagen">${foto(portadaImg, "Torta de la casa")}
        <div class="sello"><span class="sello-icono">${I.calendario}</span><div><b>Reserva en línea</b><span>Elige el día y la hora de tu pedido</span></div></div>
      </div>
    </div></section>

    ${hayAgenda() ? `<section class="seccion-agenda"><div class="contenedor">${avisoAgenda(false)}</div></section>` : ""}

    ${hayHoy() ? `<section class="seccion seccion-hoy" id="hoy"><div class="contenedor">
      <div class="cabeza-seccion"><div><span class="sobretitulo"><i class="punto-vivo" aria-hidden="true"></i>${esc(DH.titulo)} · ${esc(fechaLarga(hoy()))}</span><h2 class="titulo-seccion">Listos para hoy, sin esperar</h2><p class="bajada">${esc(DH.texto)}</p></div>
      ${tarjetasHoy().length > 4 ? `<a class="enlace" href="#/hoy">Ver todo lo de hoy ${I.flecha.replace("<svg", '<svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</a>` : ""}</div>
      <div class="grilla-productos">${tarjetasHoy().slice(0, 4).join("")}</div>
    </div></section>` : ""}

    <section class="seccion alt"><div class="contenedor">
      <div class="cabeza-seccion"><div><span class="sobretitulo">Catálogo</span><h2 class="titulo-seccion">¿Qué se te antoja?</h2></div><a class="enlace" href="#/catalogo">Ver todo el catálogo ${I.flecha.replace("<svg", '<svg style="width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2"')}</a></div>
      <div class="grilla-categorias">${C.categorias.map(c => `<a class="tarjeta-categoria" href="#/catalogo/${esc(c.id)}">${foto(c, "")}<span class="flecha">${I.flecha}</span><div class="texto"><h3>${esc(c.nombre)}</h3><p>${esc(c.descripcion)}</p></div></a>`).join("")}</div>
    </div></section>

    ${dest.length ? `<section class="seccion"><div class="contenedor">
      <div class="cabeza-seccion"><div><span class="sobretitulo">Los más pedidos</span><h2 class="titulo-seccion">Favoritos de la casa</h2></div></div>
      <div class="grilla-productos">${dest.slice(0, 8).map(tarjetaProducto).join("")}</div>
    </div></section>` : ""}

    <section class="seccion alt" id="como-reservar"><div class="contenedor">
      <div class="cabeza-seccion"><div><span class="sobretitulo">Cómo reservar</span><h2 class="titulo-seccion">Tu pedido en cuatro pasos</h2>
      <p class="bajada">Trabajamos con reserva para preparar todo fresco. Puedes reservar desde ${T.reservas.diasAnticipacion} días antes.</p></div></div>
      <div class="pasos">
        <div class="paso"><h3>Elige tu sabor</h3><p>Revisa el catálogo y entra al producto que te guste.</p></div>
        <div class="paso"><h3>Elige el tamaño</h3><p>Selecciona para cuántas personas y agrégalo a tu pedido.</p></div>
        <div class="paso"><h3>Reserva el día</h3><p>Escoge fecha, hora y si retiras o prefieres delivery.</p></div>
        <div class="paso"><h3>Confirma y paga</h3><p>Transferencia o efectivo. Te confirmamos por WhatsApp.</p></div>
      </div></div></section>

    ${bandaEventos()}

    ${bloqueRedes()}

    ${bloqueNosotros(false).replace('class="seccion alt"', 'class="seccion"')}
    ${bloqueUbicacion(false).replace('class="seccion"', 'class="seccion alt"')}

    <section class="seccion"><div class="contenedor"><div class="banda">
      <div><h2>¿Tienes una celebración en mente?</h2><p>Reserva tu torta hoy y olvídate del postre.</p></div>
      <a class="boton" href="#/catalogo">Reservar ahora ${I.flecha}</a>
    </div></div></section>`;
  }

  function paginaCatalogo(cid) {
    const esHoy = cid === "__hoy", c = !esHoy && cid && cat(cid);
    if (cid && !c && !esHoy) return paginaNoEncontrada();
    const pest = `<div class="pestanas"><div class="contenedor"><div class="pestanas-in" role="navigation" aria-label="Categorías">
      ${DH.activo ? `<a class="pestana pestana-hoy" href="#/hoy" ${cid === "__hoy" ? 'aria-current="page"' : ""}><i class="punto-vivo" aria-hidden="true"></i>${esc(DH.titulo)}<span class="c">${(HOY || []).length}</span></a>` : ""}
      <a class="pestana" href="#/catalogo" ${!c && cid !== "__hoy" ? 'aria-current="page"' : ""}>Todo<span class="c">${C.productos.length}</span></a>
      ${C.categorias.map(x => `<a class="pestana" href="#/catalogo/${esc(x.id)}" ${c && c.id === x.id ? 'aria-current="page"' : ""}>${esc(x.nombre)}<span class="c">${prodsDe(x.id).length}</span></a>`).join("")}
    </div></div></div>`;
    const grupos = lista => { const g = new Map(); lista.forEach(p => { const k = p.grupo || ""; if (!g.has(k)) g.set(k, []); g.get(k).push(p); }); return [...g]; };
    let cuerpo;
    if (esHoy) {
      cuerpo = HOY === null ? `<div class="vacio" style="margin-top:32px">Cargando…</div>`
        : hayHoy() ? `<div class="grupo"><div class="grilla-productos">${tarjetasHoy().join("")}</div></div>`
        : `<div class="vacio" style="margin-top:32px">${I.torta}<b>Hoy no hay productos listos</b><span>Puedes reservar cualquier producto del catálogo con ${R.diasAnticipacion} días de anticipación.</span><a class="boton" href="#/catalogo">Ver catálogo</a></div>`;
      return `<section class="cat-cabeza"><div class="contenedor">
        <nav class="migas" aria-label="Ruta"><a href="#/">Inicio</a><span>/</span><a href="#/catalogo">Catálogo</a><span>/</span><span>${esc(DH.titulo)}</span></nav>
        <h1 class="titulo-seccion">${esc(DH.titulo)}</h1>
        <p class="bajada">${esc(DH.texto)} Se entregan hoy, ${esc(fechaLarga(hoy()))}.</p>
      </div></section>${pest}<section style="padding-bottom:clamp(56px,8vw,96px)"><div class="contenedor">${cuerpo}</div></section>`;
    }
    if (c) {
      const gs = grupos(prodsDe(c.id));
      cuerpo = gs.map(([g, ps]) => `<div class="grupo">${gs.length > 1 || g ? `<div class="grupo-titulo"><h2>${esc(g || c.nombre)}</h2><span>${ps.length} ${ps.length === 1 ? "producto" : "productos"}</span></div>` : ""}<div class="grilla-productos">${ps.map(tarjetaProducto).join("")}</div></div>`).join("");
    } else {
      cuerpo = C.categorias.map(x => `<div class="grupo"><div class="grupo-titulo"><h2>${esc(x.nombre)}</h2><span>${prodsDe(x.id).length} productos</span></div><div class="grilla-productos">${prodsDe(x.id).map(tarjetaProducto).join("")}</div></div>`).join("");
    }
    return `<section class="cat-cabeza"><div class="contenedor">
        <nav class="migas" aria-label="Ruta"><a href="#/">Inicio</a><span>/</span>${c ? `<a href="#/catalogo">Catálogo</a><span>/</span><span>${esc(c.nombre)}</span>` : "<span>Catálogo</span>"}</nav>
        <h1 class="titulo-seccion">${c ? esc(c.nombre) : "Nuestro catálogo"}</h1>
        <p class="bajada">${c ? esc(c.descripcion) : "Elige un producto para ver sus tamaños y precios. Todo se prepara por encargo."}</p>
      </div></section>
      ${pest}
      <section style="padding-bottom:clamp(56px,8vw,96px)"><div class="contenedor">${cuerpo}</div></section>`;
  }

  let ficha = null;
  function paginaProducto(id, modoHoy) {
    const p = prod(id); if (!p) return paginaNoEncontrada();
    const c = cat(p.categoria), agot = p.disponible === false;
    const SB = p.sabores, armable = armableHoy(p);
    ficha = { id: p.id, op: 0, cant: 1, mensaje: "", sab: SB ? SB.opciones.map(() => 0) : null, modo: modoHoy && armable ? "hoy" : "encargo" };
    const filasHoy = DH.activo && HOY ? HOY.filter(x => x.id === p.id) : [];
    const otros = prodsDe(p.categoria).filter(x => x.id !== p.id).slice(0, 4);
    const dias = Math.max(T.reservas.diasAnticipacion, p.diasAnticipacion || 0);
    const pers = esPersonas(p);
    return `<section class="ficha"><div class="contenedor">
      <nav class="migas" aria-label="Ruta"><a href="#/">Inicio</a><span>/</span><a href="#/catalogo">Catálogo</a><span>/</span><a href="#/catalogo/${esc(c.id)}">${esc(c.nombre)}</a><span>/</span><span>${esc(p.nombre)}</span></nav>
      <div class="ficha-in">
        <div class="ficha-galeria"><div style="position:relative">${foto(p, p.nombre)}${p.etiqueta && !agot ? `<span class="etiqueta">${esc(p.etiqueta)}</span>` : ""}</div></div>
        <div>
          <span class="sobretitulo">${esc(p.grupo || c.nombre)}</span>
          <h1>${esc(p.nombre)}</h1>
          <p class="descripcion">${esc(p.descripcion)}</p>
          <div class="precio-grande" id="f-precio" aria-live="polite">${clp(p.opciones[0].precio)}</div>
          ${filasHoy.length || armable ? `<div class="aviso-hoy"><div><b><i class="punto-vivo" aria-hidden="true"></i>${filasHoy.length ? "Hay listos para hoy" : "Puedes armarla hoy"}</b><span>${filasHoy.length ? `Sin esperar los ${R.diasAnticipacion} días de reserva.` : "Con los pasteles que tenemos listos hoy: elige “Para hoy” más abajo."}</span></div>
            ${filasHoy.map(x => `<div class="aviso-hoy-fila"><span>${esc(x.sab || (p.opciones.length > 1 ? p.opciones[x.op].nombre : p.nombre))} · <b>${clp(p.opciones[x.op].precio)}</b> <small>(${x.stock === 1 ? "último" : "quedan " + x.stock})</small></span>
              <button type="button" class="boton chico" data-hoy-add="${esc(x.clave)}" ${quedanClave(x.clave) ? "" : "disabled"}>${quedanClave(x.clave) ? "Agregar para hoy" : "En tu pedido"}</button></div>`).join("")}</div>` : ""}
          ${p.opciones.length > 1 ? `<div class="bloque"><div class="bloque-titulo" id="f-op-t">${esc(p.opcionTitulo || "Elige una opción")}</div>
            <div class="opciones" role="radiogroup" aria-labelledby="f-op-t">${p.opciones.map((o, i) => `<button type="button" class="opcion" role="radio" aria-checked="${i === 0}" data-op="${i}">
              ${pers ? `<span class="personas" aria-hidden="true">${"<i></i>".repeat(Math.min(6, i + 1))}</span>` : ""}<b>${esc(o.nombre)}</b><span>${clp(o.precio)}</span></button>`).join("")}</div></div>` : ""}
          ${SB ? `<div class="bloque" id="f-sabores">
            ${armable ? `<div class="modo-caja" role="radiogroup" aria-label="¿Para cuándo?"><button type="button" role="radio" data-modo="encargo" aria-checked="${ficha.modo === "encargo"}"><b>Por encargo</b><span>Con ${R.diasAnticipacion} días de anticipación</span></button><button type="button" role="radio" data-modo="hoy" aria-checked="${ficha.modo === "hoy"}"><b>Para hoy</b><span>Con los pasteles listos hoy</span></button></div>` : ""}
            <div class="bloque-titulo" style="display:flex;justify-content:space-between;gap:12px"><span>${esc(SB.titulo || "Elige los sabores")}</span><span class="sab-cuenta" id="f-sab-cuenta" aria-live="polite">0 de ${SB.cantidad}</span></div>
            <p class="letra-chica" style="text-align:left;margin:-4px 0 10px">Puedes repetir el mismo sabor.</p>
            <div class="sabores">${SB.opciones.map((s, i) => `<div class="sabor" id="f-sabor-${i}"><span>${esc(sabNom(s))}<small class="sab-quedan" id="f-sab-q-${i}"></small></span><div class="cantidad chica" role="group" aria-label="${esc(sabNom(s))}"><button type="button" data-sab-menos="${i}" aria-label="Quitar ${esc(sabNom(s))}" disabled>−</button><output class="num" id="f-sab-${i}">0</output><button type="button" data-sab-mas="${i}" aria-label="Agregar ${esc(sabNom(s))}">+</button></div></div>`).join("")}</div></div>` : ""}
          <div class="ficha-comprar">
            <div class="cantidad" role="group" aria-label="Cantidad"><button type="button" id="f-menos" aria-label="Quitar uno" disabled>−</button><output id="f-cant" class="num">1</output><button type="button" id="f-mas" aria-label="Agregar uno">+</button></div>
            <button type="button" class="boton" id="f-agregar" ${agot ? "disabled" : ""}>${agot ? "Agotado por ahora" : `Agregar al pedido · <span class="num" id="f-total">${clp(p.opciones[0].precio)}</span>`}</button>
          </div>
          <div class="notas-ficha">
            <div>${I.calendario}<span>Se reserva con al menos <b>${dias} días</b> de anticipación. Eliges la fecha y la hora al confirmar.</span></div>
            ${hayAgenda() ? `<div class="nota-agenda"><span aria-hidden="true">✦</span><span><b>${esc(AG.titulo)}:</b> ${fechasAgenda().filter(f => f.fecha >= hoy()).map(f => `${esc(f.nombre)}, ${hoy() > f.cierre ? "agenda cerrada" : "pedidos hasta el " + esc(fechaCorta(f.cierre))}`).join(" · ")}.</span></div>` : ""}
            <div>${I.moto}<span>${[T.entrega.retiro.activo && "Retiro en el local", T.entrega.delivery.activo && "delivery según la distancia"].filter(Boolean).join(" o ").replace(/^./, m => m.toUpperCase())}.</span></div>
          </div>
        </div>
      </div>
      ${otros.length ? `<div class="grupo" style="margin-top:clamp(56px,7vw,88px)"><div class="grupo-titulo"><h2>También te puede gustar</h2></div><div class="grilla-productos">${otros.map(tarjetaProducto).join("")}</div></div>` : ""}
    </div></section>`;
  }
  function activarProducto() {
    const p = prod(ficha.id);
    const pintar = () => {
      const pr = p.opciones[ficha.op].precio;
      $("#f-precio").textContent = clp(pr);
      if ($("#f-total")) $("#f-total").textContent = clp(pr * ficha.cant);
      $("#f-cant").textContent = ficha.cant; $("#f-menos").disabled = ficha.cant <= 1;
      $$(".opcion").forEach(b => b.setAttribute("aria-checked", +b.dataset.op === ficha.op));
      // si el tamaño tiene su propia foto, se muestra esa
      const im = $(".ficha-galeria img"), src = p.opciones[ficha.op].imagen || p.imagen;
      if (im && src && im.getAttribute("src") !== src) im.setAttribute("src", src);
    };
    $$(".opcion").forEach(b => b.addEventListener("click", () => { ficha.op = +b.dataset.op; pintar(); }));
    $(".opciones") && $(".opciones").addEventListener("keydown", e => {
      if (!["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(e.key)) return; e.preventDefault();
      const n = p.opciones.length; ficha.op = (ficha.op + (e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : n - 1)) % n; pintar(); $$(".opcion")[ficha.op].focus();
    });
    $("#f-mas").addEventListener("click", () => { ficha.cant = Math.min(20, ficha.cant + 1); pintar(); });
    $("#f-menos").addEventListener("click", () => { ficha.cant = Math.max(1, ficha.cant - 1); pintar(); });
    // Caja con sabores a elección (ej: 3 pasteles, se pueden repetir)
    const SB = p.sabores, total = () => ficha.sab ? ficha.sab.reduce((a, b) => a + b, 0) : 0;
    const enHoy = () => ficha.modo === "hoy";
    // pasteles de ese sabor que quedan hoy (descontando lo que ya está en el carrito)
    const quedanSab = i => { const k = claveSabor(SB.opciones[i]); return k ? quedanClave(k) : 0; };
    const pintarSab = () => {
      if (!SB) return;
      const t = total(), lleno = t >= SB.cantidad;
      ficha.sab.forEach((n, i) => {
        const q = quedanSab(i), sinStock = enHoy() && q <= 0;
        $("#f-sab-" + i).textContent = n; $(`[data-sab-menos="${i}"]`).disabled = n <= 0;
        $(`[data-sab-mas="${i}"]`).disabled = lleno || (enHoy() && n >= q);
        $("#f-sab-q-" + i).textContent = enHoy() ? (q > 0 ? ` · quedan ${q} hoy` : " · sin stock hoy") : "";
        $("#f-sabor-" + i).classList.toggle("sin-stock", sinStock);
      });
      const c = $("#f-sab-cuenta"); c.textContent = `${t} de ${SB.cantidad}`; c.classList.toggle("ok", lleno);
      if (lleno) $("#f-sabores").classList.remove("falta");
      $$("[data-modo]").forEach(b => b.setAttribute("aria-checked", b.dataset.modo === ficha.modo));
      const ag = $("#f-agregar"); if (ag && !ag.disabled) ag.firstChild.textContent = enHoy() ? "Agregar para hoy · " : "Agregar al pedido · ";
    };
    if (SB) $("#f-sabores").addEventListener("click", e => {
      const md = e.target.closest("[data-modo]");
      if (md) { if (ficha.modo !== md.dataset.modo) { ficha.modo = md.dataset.modo; ficha.sab = ficha.sab.map(() => 0); } pintarSab(); return; }
      const m = e.target.closest("[data-sab-mas]"), q = e.target.closest("[data-sab-menos]");
      if (m && total() < SB.cantidad && !(enHoy() && ficha.sab[+m.dataset.sabMas] >= quedanSab(+m.dataset.sabMas))) ficha.sab[+m.dataset.sabMas]++;
      if (q && ficha.sab[+q.dataset.sabMenos] > 0) ficha.sab[+q.dataset.sabMenos]--;
      pintarSab();
    });
    // "Sabores: Chocolate ×2, Dulce Mamá" (mismo orden siempre, para juntar cajas iguales en el carrito)
    const textoSabores = () => "Sabores: " + SB.opciones.map((s, i) => ficha.sab[i] ? sabNom(s) + (ficha.sab[i] > 1 ? " ×" + ficha.sab[i] : "") : "").filter(Boolean).join(", ");
    $("#f-agregar").addEventListener("click", () => {
      if (SB && total() < SB.cantidad) {
        const falta = SB.cantidad - total();
        $("#f-sabores").classList.add("falta"); $("#f-sabores").scrollIntoView({ behavior: "smooth", block: "center" });
        aviso(`Elige ${falta === SB.cantidad ? "los " + falta + " pasteles" : falta === 1 ? "1 pastel más" : falta + " pasteles más"} para tu caja`);
        return;
      }
      if (SB && enHoy()) {
        // caja para hoy: usa pasteles del stock de hoy
        if (ficha.sab.some((n, i) => n * ficha.cant > quedanSab(i))) { aviso(ficha.cant > 1 ? `No alcanzan los pasteles de hoy para ${ficha.cant} cajas` : "Ya no quedan suficientes pasteles de hoy"); return; }
        const usa = SB.opciones.map((s, i) => { if (!ficha.sab[i]) return null; const k = claveSabor(s); return { clave: k, id: s.id, opcion: k.slice(s.id.length + 1), cant: ficha.sab[i] }; }).filter(Boolean);
        agregar(p.id, ficha.op, ficha.cant, textoSabores(), true, { usa });
        aviso(`${p.nombre} agregada para hoy`, "Ver pedido", abrirCarrito);
      } else {
        agregar(p.id, ficha.op, ficha.cant, SB ? textoSabores() : "");
        aviso(`${p.nombre}${p.opciones.length > 1 ? " (" + p.opciones[ficha.op].nombre + ")" : ""} agregado`, "Ver pedido", abrirCarrito);
      }
      ficha.cant = 1; if (SB) ficha.sab = ficha.sab.map(() => 0); pintar(); pintarSab();
      if (SB && enHoy() && !armableHoy(p)) ruta(true);   // se acabaron los pasteles de hoy
    });
    pintarSab();
  }

  function paginaNosotros() { return bloqueNosotros(true) + bloqueRedes().replace('class="seccion redes"', 'class="seccion redes alt"') + `<section class="seccion alt"><div class="contenedor"><div class="banda"><div><h2>Haz tu pedido</h2><p>Elige tu torta favorita y reserva el día.</p></div><a class="boton" href="#/catalogo">Ver catálogo ${I.flecha}</a></div></div></section>`; }
  function paginaUbicacion() { return bloqueUbicacion(true); }
  function paginaNoEncontrada() { return `<section class="seccion"><div class="contenedor vacio">${I.torta}<b>No encontramos esta página</b><a class="boton" href="#/catalogo">Ir al catálogo</a></div></section>`; }

  /* ------------------------------------------------------------------
     Eventos y banquetería (#/eventos): cotización por WhatsApp
     ------------------------------------------------------------------ */
  const ev = { formato: "", personas: 0 };
  const evFormatos = () => EV.formatos || [];
  const evFormato = () => evFormatos().find(f => f.id === ev.formato) || evFormatos()[0];
  function evTramo(f, n) { const t = [...f.tramos].sort((a, b) => a.desde - b.desde); let r = t[0]; t.forEach(x => { if (n >= x.desde) r = x; }); return r; }
  function paginaEventos() {
    if (!EV.activo) return paginaNoEncontrada();
    const fs = evFormatos(); if (!ev.formato && fs[0]) ev.formato = fs[0].id;
    if (!ev.personas) ev.personas = Math.max(EV.minimoPersonas || 10, 30);
    const dias = EV.diasAnticipacion || 5, fmin = sumarDias(hoy(), dias);
    return `<section class="ev-hero"><div class="contenedor ev-hero-in">
      <div class="ev-hero-txt">
        <span class="ev-sobre">Banquetería · Coffee breaks · Celebraciones</span>
        <h1>${esc(EV.titulo)}</h1>
        <p>${esc(EV.bajada)}</p>
        <div class="ev-chips"><span>${I.calendario}Con ${dias} días de anticipación</span><span>${I.corazon}Desde ${EV.minimoPersonas || 10} personas</span><span>${I.batidor}Dulce y salado</span></div>
        <a class="boton" href="#ev-cotizar" data-ancla>Cotizar mi evento ${I.flecha}</a>
      </div>
      <div class="ev-collage" aria-hidden="true">${fs.slice(0, 2).map((f, i) => `<div class="ev-foto f${i}">${foto(f, "")}</div>`).join("")}<div class="ev-sello"><b class="num">${EV.minimoPersonas || 10}+</b><span>personas</span></div></div>
    </div></section>

    <section class="seccion" id="ev-cotizar"><div class="contenedor">
      <div class="cabeza-seccion"><div><span class="sobretitulo">Paso 1</span><h2 class="titulo-seccion">Elige el formato</h2><p class="bajada">Después puedes combinarlos: cuéntanos en los comentarios.</p></div></div>
      <div class="ev-formatos" role="radiogroup" aria-label="Formato" id="ev-formatos"></div>

      <div class="ev-grid">
        <div class="ev-calc tarjeta" id="ev-calc"></div>
        <form class="ev-form tarjeta" id="ev-form" novalidate>
          <span class="sobretitulo">Paso 3</span><h2 class="ev-h">Datos del evento</h2>
          <label class="campo"><span>Nombre y apellido</span><input id="ev-nombre" autocomplete="name" required></label>
          <label class="campo"><span>Teléfono / WhatsApp</span><input id="ev-telefono" type="tel" inputmode="tel" autocomplete="tel" placeholder="+56 9 1234 5678" required></label>
          <div class="fila">
            <label class="campo"><span>Fecha del evento</span><input id="ev-fecha" type="date" min="${fmin}" required></label>
            <label class="campo"><span>Hora aprox. <small>(opcional)</small></span><input id="ev-hora" type="time"></label>
          </div>
          <label class="campo"><span>Tipo de evento</span><select id="ev-tipo">${(EV.tiposEvento || []).map(t => `<option>${esc(t)}</option>`).join("")}</select></label>
          <label class="campo"><span>Comuna o lugar <small>(opcional)</small></span><input id="ev-lugar" placeholder="Ej: Maipú, oficina en Providencia"></label>
          <label class="campo"><span>Comentarios <small>(opcional)</small></span><textarea id="ev-notas" placeholder="Ej: mitad dulce y mitad salado, alguien celíaco, retiro o despacho…"></textarea></label>
          <p class="letra-chica" style="text-align:left">Reservas desde el <b>${esc(fechaLarga(fmin))}</b> (${dias} días de anticipación).</p>
          <button class="boton ancho" type="submit">${I.whatsapp}Enviar cotización por WhatsApp</button>
          <p class="letra-chica">${esc(EV.aviso || "")}</p>
        </form>
      </div>
    </div></section>`;
  }
  function pintarEvFormatos() {
    $("#ev-formatos").innerHTML = evFormatos().map(f => { const t = [...f.tramos].sort((a, b) => a.precio - b.precio)[0];
      return `<button type="button" class="ev-formato" role="radio" aria-checked="${f.id === ev.formato}" data-evf="${esc(f.id)}">
        ${foto(f, "")}<div class="ev-formato-txt"><span class="radio" aria-hidden="true"></span><h3>${esc(f.nombre)}</h3><p>${esc(f.descripcion)}</p>
        <ul>${(f.incluye || []).map(x => `<li>${esc(x)}</li>`).join("")}</ul><span class="ev-desde">desde <b>${clp(t.precio)}</b> por persona</span></div></button>`; }).join("");
  }
  function pintarEvCalc() {
    const min = EV.minimoPersonas || 10, max = EV.maximoPersonas || 200;
    $("#ev-calc").innerHTML = `<span class="sobretitulo">Paso 2</span><h2 class="ev-h">¿Para cuántas personas?</h2>
      <div class="ev-personas">
        <div class="cantidad" role="group" aria-label="Personas"><button type="button" data-evp="-5" aria-label="5 personas menos">−</button><input id="ev-n" class="num" type="number" inputmode="numeric" min="${min}" max="${max}" value="${ev.personas}" aria-label="Personas"><button type="button" data-evp="5" aria-label="5 personas más">+</button></div>
        <input type="range" id="ev-rango" min="${min}" max="${max}" step="1" value="${ev.personas}" aria-label="Personas">
      </div>
      <div id="ev-res" aria-live="polite"></div>`;
    pintarEvRes();
  }
  function pintarEvRes() {
    const f = evFormato(); if (!f) return;
    const min = EV.minimoPersonas || 10, max = EV.maximoPersonas || 200;
    ev.personas = Math.min(max, Math.max(min, Math.round(ev.personas) || min));
    $("#ev-n").value = ev.personas; $("#ev-rango").value = ev.personas;
    $("#ev-rango").style.setProperty("--p", ((ev.personas - min) / (max - min) * 100) + "%");
    const t = evTramo(f, ev.personas), total = t.precio * ev.personas, bocados = t.bocados * ev.personas;
    const tramos = [...f.tramos].sort((a, b) => a.desde - b.desde);
    $("#ev-res").innerHTML = `
      <div class="ev-numeros">
        <div><b class="num">${clp(t.precio)}</b><span>por persona</span></div>
        <div><b class="num">${t.bocados}</b><span>bocados por persona</span></div>
        <div><b class="num">${bocados.toLocaleString("es-CL")}</b><span>bocados en total</span></div>
      </div>
      <div class="ev-total"><span>Total estimado · ${esc(f.nombre.toLowerCase())}</span><b class="num">${clp(total)}</b></div>
      <h3 class="ev-sub">Mientras más personas, menor precio</h3>
      <div class="ev-tramos">${tramos.map((x, i) => { const hasta = tramos[i + 1] ? tramos[i + 1].desde - 1 : null; const act = x === t;
        return `<div class="ev-tramo ${act ? "activo" : ""}"><span>${x.desde}${hasta ? "–" + hasta : "+"} personas</span><span>${x.bocados} bocados c/u</span><b class="num">${clp(x.precio)}</b></div>`; }).join("")}</div>`;
  }
  function activarEventos() {
    if (!$("#ev-form")) return;
    pintarEvFormatos(); pintarEvCalc();
    $("#ev-formatos").onclick = e => { const b = e.target.closest("[data-evf]"); if (!b) return; ev.formato = b.dataset.evf; pintarEvFormatos(); pintarEvRes(); };
    const calc = $("#ev-calc");
    calc.onclick = e => { const b = e.target.closest("[data-evp]"); if (!b) return; ev.personas += Number(b.dataset.evp); pintarEvRes(); };
    calc.oninput = e => { if (e.target.id === "ev-rango") { ev.personas = Number(e.target.value); pintarEvRes(); } };
    calc.onchange = e => { if (e.target.id === "ev-n") { ev.personas = Number(e.target.value); pintarEvRes(); } };
    $("#ev-form").onsubmit = e => {
      e.preventDefault();
      const v = id => $("#" + id).value.trim(), dias = EV.diasAnticipacion || 5, fmin = sumarDias(hoy(), dias);
      ["ev-nombre", "ev-telefono", "ev-fecha"].forEach(id => { $("#" + id).removeAttribute("aria-invalid"); quitarError($("#" + id)); });
      let primero = null; const err = (id, m) => { marcarError($("#" + id), m); primero = primero || $("#" + id); };
      if (!v("ev-nombre")) err("ev-nombre", "Escribe tu nombre.");
      if (v("ev-telefono").replace(/\D/g, "").length < 8) err("ev-telefono", "Escribe un teléfono válido.");
      if (!v("ev-fecha")) err("ev-fecha", "Elige la fecha del evento.");
      else if (v("ev-fecha") < fmin) err("ev-fecha", `Para eventos necesitamos ${dias} días de anticipación (desde el ${fechaCorta(fmin)}).`);
      if (primero) { primero.focus(); return; }
      const f = evFormato(), t = evTramo(f, ev.personas);
      const l = [`🎉 *Cotización de evento* · ${N.nombre}`, "",
        `👤 ${v("ev-nombre")} · ${v("ev-telefono")}`,
        `🎈 ${v("ev-tipo")}`,
        `📅 ${fechaLarga(v("ev-fecha"))}${v("ev-hora") ? ", " + v("ev-hora") : ""}`,
        v("ev-lugar") ? `📍 ${v("ev-lugar")}` : "",
        "", `🍰 ${f.nombre} para *${ev.personas} personas*`,
        `   ${clp(t.precio)} por persona · ${t.bocados} bocados c/u (${(t.bocados * ev.personas).toLocaleString("es-CL")} en total)`,
        `   Total referencial: ${clp(t.precio * ev.personas)}`,
        v("ev-notas") ? `\n📝 ${v("ev-notas")}` : ""].filter(x => x !== "").join("\n").replace(/\n(🍰)/, "\n\n$1");
      window.open(linkWsp(l), "_blank", "noopener");
      aviso("Se abrió WhatsApp con tu cotización. Envíala y te respondemos a la brevedad.");
    };
  }
  function bandaEventos() {
    if (!EV.activo) return "";
    return `<section class="seccion"><div class="contenedor"><a class="ev-banda" href="#/eventos">
      <div><span class="ev-sobre">${esc(EV.titulo)}</span><h2>¿Tienes un evento o un coffee break?</h2><p>Cotiza bocados dulces y salados para tu grupo, con precio por persona.</p></div>
      <span class="boton">Cotizar ${I.flecha}</span></a></div></section>`;
  }

  /* ------------------------------------------------------------------
     Delivery (misma fórmula que la app de ventas)
     ------------------------------------------------------------------ */
  function redondear(v, paso = 500, modo = "cercano") { v = Math.max(0, Number(v) || 0); if (!v) return 0; const r = modo === "arriba" ? Math.ceil(v / paso) * paso : Math.round(v / paso) * paso; return Math.max(paso, r); }
  const ENV = () => T.entrega.delivery.envio;
  // (km de ida × 2 ÷ rendimiento × bencina) + comisión, redondeado hacia arriba
  function costoEnvio(km) {
    const e = ENV(); km = Math.max(0, Number(km) || 0); if (!km) return 0;
    return redondear(km * 2 / (+e.rendimiento || 14) * (+e.bencina || 0) + (+e.comision || 0), +e.paso || 500, "arriba");
  }
  const n1 = x => (Math.round(x * 10) / 10).toLocaleString("es-CL");
  async function getJSON(url) {
    const ctl = new AbortController(), to = setTimeout(() => ctl.abort(), 12000);
    try { const r = await fetch(url, { signal: ctl.signal, headers: { Accept: "application/json" } }); if (!r.ok) throw new Error("http " + r.status); return await r.json(); } finally { clearTimeout(to); }
  }
  const cortoDir = s => String(s || "").split(",").map(x => x.trim()).filter(x => x && !/^(Santiago|Provincia de Santiago|Provincia de Talagante|Provincia de Maipo|Provincia de Cordillera|Provincia de Chacabuco|Región Metropolitana de Santiago|Chile|\d{7})$/.test(x)).slice(0, 4).join(", ");
  // Busca la dirección (primero dentro de la Región Metropolitana). Devuelve [{nombre, comuna, lat, lon}]
  const norm = s => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
  // Busca la dirección dentro de la comuna elegida. Devuelve [{nombre, comuna, lat, lon}]
  async function buscarDireccion(q, comuna) {
    q = String(q || "").trim(); if (!q) return [];
    const nc = norm(comuna), enComuna = nombres => !nc || nombres.some(n => norm(n) === nc);
    const texto = comuna && !norm(q).includes(nc) ? q + ", " + comuna : q;
    const base = "https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=10&countrycodes=cl&accept-language=es&q=" + encodeURIComponent(texto);
    const map = r => { const vistos = new Set(); return (r || []).map(x => { const a = x.address || {};
      if (!enComuna([a.suburb, a.town, a.city, a.village, a.municipality, a.city_district, a.county])) return null;
      const calle = a.road ? a.road + (a.house_number ? " " + a.house_number : "") : "";
      return { nombre: calle ? [calle, a.neighbourhood && !a.house_number ? a.neighbourhood : "", comuna].filter(Boolean).join(", ") : cortoDir(x.display_name), comuna, lat: +x.lat, lon: +x.lon }; })
      .filter(x => x && !vistos.has(x.nombre) && vistos.add(x.nombre)).slice(0, 5); };
    try { const r = map(await getJSON(base + "&viewbox=-71.25,-33.10,-70.35,-33.85&bounded=1")); if (r.length) return r; } catch (e) {}
    let p; try { p = await getJSON("https://photon.komoot.io/api/?limit=10&lang=default&lat=-33.47&lon=-70.74&q=" + encodeURIComponent(texto)); } catch (e) { if (!navigator.onLine) throw e; return []; }
    return (p.features || []).filter(f => { const o = f.properties || {}; return o.countrycode === "CL" && enComuna([o.district, o.city, o.county]); }).slice(0, 5)
      .map(f => { const o = f.properties; return { nombre: [o.name, o.street && o.street !== o.name ? o.street + (o.housenumber ? " " + o.housenumber : "") : "", comuna].filter(Boolean).join(", "), comuna, lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0] }; });
  }
  const OTRA_COMUNA = "Otra comuna";
  const comunasDelivery = () => { const l = (T.entrega.delivery.comunas || []).slice(); return l.length ? [l[0], ...l.slice(1).sort((a, b) => a.localeCompare(b, "es"))] : []; };
  const claveDir = () => co.direccion.trim() + "|" + co.comuna;
  function haversine(a, b) { const t = x => x * Math.PI / 180, dl = t(b.lat - a.lat), dn = t(b.lon - a.lon); const h = Math.sin(dl / 2) ** 2 + Math.cos(t(a.lat)) * Math.cos(t(b.lat)) * Math.sin(dn / 2) ** 2; return 2 * 6371 * Math.asin(Math.sqrt(h)); }
  // km de ida en auto desde el taller. Si el servicio de rutas falla: línea recta × 1,35 (igual que la app)
  async function rutaHasta(d) {
    const o = ENV();
    try { const j = await getJSON(`https://router.project-osrm.org/route/v1/driving/${o.lon},${o.lat};${d.lon},${d.lat}?overview=false`);
      if (j.code === "Ok" && j.routes && j.routes[0]) return { km: j.routes[0].distance / 1000, aprox: false }; } catch (e) {}
    return { km: haversine(o, d) * 1.35, aprox: true };
  }

  /* ------------------------------------------------------------------
     Reservas: fechas disponibles
     ------------------------------------------------------------------ */
  const R = T.reservas;
  // Si todo el pedido es de "Disponible hoy", se puede elegir hoy mismo.
  const soloHoy = () => carrito.length > 0 && carrito.every(l => l.hoy);
  const mezcla = () => carrito.some(l => l.hoy) && carrito.some(l => !l.hoy);
  const diasMin = () => soloHoy() ? 0 : Math.max(R.diasAnticipacion, ...carrito.filter(l => !l.hoy).map(l => prod(l.id).diasAnticipacion || 0));
  // reservas.reservarDesde: primer día que se puede elegir (cuando la agenda está llena antes)
  const desdeAgenda = () => soloHoy() ? "" : (R.reservarDesde || "");
  const fechaMin = () => { const f = sumarDias(hoy(), diasMin()); return desdeAgenda() > f ? desdeAgenda() : f; };
  const fechaMax = () => sumarDias(hoy(), R.diasMaximos);
  function horasDe(s) {
    const base = ((R.horariosPorDia || {})[deIso(s).getDay()]) || R.horarios;
    if (s !== hoy()) return base;
    const d = new Date(), limite = d.getHours() * 60 + d.getMinutes() + (+DH.margenMinutos || 60);
    return base.filter(h => { const [a, b] = h.split(":").map(Number); return a * 60 + b >= limite; });
  }
  // Agenda de fechas especiales (Navidad, Año Nuevo…)
  const AG = R.agenda || {};
  const fechasAgenda = () => AG.activo ? (AG.fechas || []) : [];
  const especial = s => fechasAgenda().find(f => f.fecha === s);
  const agendaCerrada = s => { const f = especial(s); return !!(f && f.cierre && hoy() > f.cierre); };
  const hayAgenda = () => fechasAgenda().some(f => f.fecha >= hoy());
  function avisoAgenda(compacto) {
    if (!hayAgenda()) return "";
    const fs = fechasAgenda().filter(f => f.fecha >= hoy());
    const filas = fs.map(f => { const cerr = f.cierre && hoy() > f.cierre;
      return `<div class="agenda-fila ${cerr ? "cerrada" : ""}"><b>${esc(f.nombre)} · ${esc(fechaLarga(f.fecha))}</b><span>${cerr ? "Agenda cerrada" : f.cierre ? `Pedidos hasta el <b>${esc(fechaLarga(f.cierre))}</b>` : "Agenda abierta"}</span></div>`; }).join("");
    return `<div class="agenda ${compacto ? "compacta" : ""}"><div class="agenda-cab"><span class="agenda-icono" aria-hidden="true">✦</span><div><h3>${esc(AG.titulo || "Agenda de fechas especiales")}</h3>${AG.texto ? `<p>${esc(AG.texto)}</p>` : ""}</div></div><div class="agenda-filas">${filas}</div></div>`;
  }
  function disponible(s) {
    if (s < fechaMin() || s > fechaMax() || (R.fechasCerradas || []).includes(s)) return false;
    if (agendaCerrada(s) && !(s === hoy() && soloHoy())) return false;
    if (s === hoy()) return soloHoy() && horasDe(s).length > 0; // si hay stock hoy, se atiende aunque sea día cerrado
    return !(R.diasCerrados || []).includes(deIso(s).getDay());
  }
  function primeraFecha() { let s = fechaMin(); for (let i = 0; i < 400 && s <= fechaMax(); i++) { if (disponible(s)) return s; s = sumarDias(s, 1); } return null; }

  /* ------------------------------------------------------------------
     Checkout
     ------------------------------------------------------------------ */
  const pagosActivos = () => T.pagos.filter(p => p.activo);
  const co = Object.assign({ nombre: "", telefono: "", email: "", entrega: "", zona: "", comuna: "", direccion: "", referencia: "", fecha: "", hora: "", pago: "", notas: "", mes: "", doc: "boleta", fRut: "", fRazon: "", fGiro: "", fDireccion: "", fEmail: "", km: 0, destino: null, cands: [], cotizar: false, dirCalculada: "" }, leer("dm-checkout", {}));
  if (claveDir() !== co.dirCalculada) { co.km = 0; co.destino = null; co.cotizar = false; }
  const guardarCo = () => guardar("dm-checkout", co);
  // 0 = sin calcular todavía · null = por cotizar · número = valor del delivery
  function costoDelivery() {
    if (co.entrega !== "delivery") return 0;
    if (co.cotizar) return null;
    return co.km ? costoEnvio(co.km) : 0;
  }
  const deliveryListo = () => co.entrega !== "delivery" || co.cotizar || co.km > 0;

  function paginaCheckout() {
    if (!carrito.length) return `<section class="checkout"><div class="contenedor"><div class="vacio">${I.torta}<b>Aún no tienes productos en tu pedido</b><span>Elige algo rico en el catálogo para empezar tu reserva.</span><a class="boton" href="#/catalogo">Ver catálogo</a></div></div></section>`;
    // valores por defecto válidos
    const opsEnt = [T.entrega.retiro.activo && "retiro", T.entrega.delivery.activo && "delivery"].filter(Boolean);
    if (!opsEnt.includes(co.entrega)) co.entrega = opsEnt[0];
    if (!pagosActivos().some(p => p.id === co.pago)) co.pago = (pagosActivos()[0] || {}).id || "";
    if (co.fecha && !disponible(co.fecha)) { co.fecha = ""; co.hora = ""; }
    if (co.fecha && co.hora && !horasDe(co.fecha).includes(co.hora)) co.hora = "";
    const pf = primeraFecha();
    if (!co.mes || co.mes < (pf || hoy()).slice(0, 7)) co.mes = (co.fecha || pf || hoy()).slice(0, 7);
    guardarCo();

    return `<section class="checkout"><div class="contenedor">
      <nav class="migas" aria-label="Ruta"><a href="#/">Inicio</a><span>/</span><a href="#/catalogo">Catálogo</a><span>/</span><span>Finalizar reserva</span></nav>
      <h1>Finalizar reserva</h1>
      <p class="bajada">Completa tus datos, elige cuándo lo quieres y cómo pagar. Te confirmamos por WhatsApp.</p>
      <form class="checkout-in" id="form-co" novalidate>
        <div>
          <div class="paso-checkout"><h2><span class="n">1</span>Tus datos</h2>
            <label class="campo"><span>Nombre y apellido</span><input id="c-nombre" autocomplete="name" value="${esc(co.nombre)}" required></label>
            <div class="fila">
              <label class="campo"><span>Teléfono / WhatsApp</span><input id="c-telefono" type="tel" inputmode="tel" autocomplete="tel" placeholder="+56 9 1234 5678" value="${esc(co.telefono)}" required></label>
              <label class="campo"><span>Correo <small>(opcional)</small></span><input id="c-email" type="email" autocomplete="email" value="${esc(co.email)}"></label>
            </div>
          </div>

          <div class="paso-checkout"><h2><span class="n">2</span>Entrega</h2>
            <div class="elegir" role="radiogroup" aria-label="Tipo de entrega" id="c-entrega"></div>
            <div id="c-delivery" style="display:grid;gap:14px"></div>
          </div>

          <div class="paso-checkout"><h2><span class="n">3</span>Fecha y hora</h2>
            <p class="letra-chica" style="text-align:left;margin-top:-8px" id="c-nota-fecha">${notaFecha(pf)}</p>
            ${avisoAgenda(true)}
            <div class="reserva"><div class="calendario" id="c-cal"></div><div id="c-horas" style="display:grid;gap:12px;align-content:start"></div></div>
          </div>

          <div class="paso-checkout"><h2><span class="n">4</span>Forma de pago</h2>
            <div class="elegir" role="radiogroup" aria-label="Forma de pago" id="c-pago"></div>
          </div>

          ${DOC.activo ? `<div class="paso-checkout"><h2><span class="n">5</span>Boleta o factura</h2>
            <div class="elegir" role="radiogroup" aria-label="Tipo de documento" id="c-doc"></div>
            <div id="c-factura" style="display:grid;gap:14px"></div>
          </div>` : ""}

          <div class="paso-checkout"><h2><span class="n">${DOC.activo ? 6 : 5}</span>Comentarios <small style="font-family:var(--f-texto);font-size:.85rem;color:var(--texto-suave);font-weight:500">(opcional)</small></h2>
            <label class="campo"><span class="sr" style="position:absolute;left:-999px">Comentarios</span><textarea id="c-notas" placeholder="Alergias, decoración, velas, quién retira…">${esc(co.notas)}</textarea></label>
          </div>
        </div>

        <aside class="resumen-pedido" id="c-resumen" aria-label="Resumen del pedido"></aside>
      </form>
    </div></section>`;
  }

  function notaFecha(pf) {
    if (!pf) return "No hay fechas disponibles por ahora. Escríbenos por WhatsApp.";
    if (soloHoy()) return pf === hoy() ? `Tu pedido está <b>listo para hoy</b>: elige una hora de hoy (o otro día si prefieres).` : `Hoy ya no quedan horarios. Primera fecha disponible: <b>${esc(fechaLarga(pf))}</b>.`;
    const base = desdeAgenda() > sumarDias(hoy(), diasMin()) ? `Nuestra agenda está completa en los próximos días. Primera fecha disponible: <b>${esc(fechaLarga(pf))}</b>.`
      : `Reservas desde el <b>${esc(fechaLarga(pf))}</b> (${diasMin()} días de anticipación${diasMin() > R.diasAnticipacion ? ", por un producto de tu pedido" : ""}).`;
    return mezcla() ? base + ` <span class="nota-mezcla">Como tu pedido mezcla productos “para hoy” con productos por encargo, todo se entrega junto en la fecha que elijas. Si quieres lo de hoy, hoy mismo, haz un pedido aparte.</span>` : base;
  }
  function activarCheckout() {
    if (!$("#form-co")) return;
    const f = $("#form-co");
    // texto libre: se guarda sin redibujar
    [["c-nombre", "nombre"], ["c-telefono", "telefono"], ["c-email", "email"], ["c-notas", "notas"]].forEach(([id, k]) => $("#" + id).addEventListener("input", e => { co[k] = e.target.value; e.target.removeAttribute("aria-invalid"); quitarError(e.target); guardarCo(); }));
    pintarEntrega(); pintarCal(); pintarHoras(); pintarPagos(); pintarDoc(); pintarResumen();
    f.addEventListener("click", e => {
      if (e.target.closest("[data-cotizar]")) { co.cotizar = true; co.km = 0; co.dirCalculada = claveDir(); co.zona = co.comuna; quitarError($("#c-direccion")); guardarCo(); pintarRuta(); pintarResumen(); }
      if (e.target.closest("[data-reintentar]")) calcularDelivery();
    });
    f.addEventListener("submit", e => { e.preventDefault(); confirmar(); });
  }
  /* Boleta o factura (se activa en config.js → documento.activo) */
  const DOC = T.documento || { activo: false };
  // RUT chileno: valida el dígito verificador (módulo 11)
  function rutValido(r) {
    const s = String(r || "").replace(/[^0-9kK]/g, "").toUpperCase(); if (s.length < 8) return false;
    const cuerpo = s.slice(0, -1), dv = s.slice(-1); let suma = 0, m = 2;
    for (let i = cuerpo.length - 1; i >= 0; i--) { suma += +cuerpo[i] * m; m = m === 7 ? 2 : m + 1; }
    const r11 = 11 - (suma % 11), esperado = r11 === 11 ? "0" : r11 === 10 ? "K" : String(r11);
    return dv === esperado;
  }
  const rutBonito = r => { const s = String(r || "").replace(/[^0-9kK]/g, "").toUpperCase(); if (s.length < 2) return r; return s.slice(0, -1).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "-" + s.slice(-1); };
  const esFactura = () => DOC.activo && co.doc === "factura";
  function pintarDoc() {
    const cont = $("#c-doc"); if (!cont) return;
    if (!["boleta", "factura"].includes(co.doc)) co.doc = "boleta";
    cont.innerHTML = elegible("doc", "boleta", co.doc, "Boleta", DOC.textoBoleta || "Para personas. No necesitas datos extra.")
      + elegible("doc", "factura", co.doc, "Factura", DOC.textoFactura || "Para empresas. Te pedimos los datos de facturación.");
    cont.onclick = e => { const b = e.target.closest("[data-doc]"); if (!b) return; co.doc = b.dataset.doc; guardarCo(); pintarDoc(); };
    const d = $("#c-factura");
    if (co.doc !== "factura") { d.innerHTML = ""; return; }
    d.innerHTML = `<div class="fila">
        <label class="campo"><span>RUT de la empresa</span><input id="c-frut" inputmode="text" placeholder="76.123.456-7" value="${esc(co.fRut)}" required></label>
        <label class="campo"><span>Razón social</span><input id="c-frazon" autocomplete="organization" value="${esc(co.fRazon)}" required></label>
      </div>
      <label class="campo"><span>Giro</span><input id="c-fgiro" placeholder="Ej: Servicios de alimentación" value="${esc(co.fGiro)}" required></label>
      <label class="campo"><span>Dirección comercial <small>(calle, número y comuna)</small></span><input id="c-fdireccion" value="${esc(co.fDireccion)}" required></label>
      <label class="campo"><span>Correo para enviar la factura</span><input id="c-femail" type="email" autocomplete="email" value="${esc(co.fEmail)}" required></label>`;
    [["c-frut", "fRut"], ["c-frazon", "fRazon"], ["c-fgiro", "fGiro"], ["c-fdireccion", "fDireccion"], ["c-femail", "fEmail"]].forEach(([id, k]) =>
      $("#" + id).addEventListener("input", e => { co[k] = e.target.value; e.target.removeAttribute("aria-invalid"); quitarError(e.target); guardarCo(); }));
    $("#c-frut").addEventListener("blur", e => { if (rutValido(e.target.value)) { co.fRut = e.target.value = rutBonito(e.target.value); guardarCo(); } });
  }
  function erroresDoc() {
    if (!esFactura()) return [];
    const e = [];
    if (!rutValido(co.fRut)) e.push([$("#c-frut"), "Revisa el RUT de la empresa"]);
    if (co.fRazon.trim().length < 2) e.push([$("#c-frazon"), "Escribe la razón social"]);
    if (co.fGiro.trim().length < 2) e.push([$("#c-fgiro"), "Escribe el giro"]);
    if (co.fDireccion.trim().length < 5) e.push([$("#c-fdireccion"), "Escribe la dirección comercial"]);
    if (!/^\S+@\S+\.\S+$/.test(co.fEmail.trim())) e.push([$("#c-femail"), "Escribe un correo válido para la factura"]);
    return e;
  }
  function datosDoc() {
    if (!DOC.activo) return null;
    if (co.doc !== "factura") return { tipo: "Boleta" };
    return { tipo: "Factura", rut: rutBonito(co.fRut), razonSocial: co.fRazon.trim(), giro: co.fGiro.trim(), direccion: co.fDireccion.trim(), email: co.fEmail.trim() };
  }
  // texto corto para la planilla, la app y el WhatsApp de aviso
  const textoDoc = d => !d ? "" : d.tipo !== "Factura" ? "🧾 Boleta" : `🧾 FACTURA · RUT ${d.rut} · ${d.razonSocial} · Giro: ${d.giro} · ${d.direccion} · ${d.email}`;

  function elegible(grupo, val, actual, titulo, desc, extra = "", deshab = false, pronto = "") {
    return `<button type="button" class="elegible" role="radio" data-${grupo}="${esc(val)}" aria-checked="${val === actual}" ${deshab ? "disabled aria-disabled=\"true\"" : ""}>
      <span class="radio" aria-hidden="true"></span><span style="flex:1"><b>${esc(titulo)}</b>${desc ? `<span class="d">${esc(desc)}</span>` : ""}${pronto ? `<span class="pronto">${esc(pronto)}</span>` : ""}</span>${extra}</button>`;
  }
  function pintarEntrega() {
    const E = T.entrega, cont = $("#c-entrega");
    cont.innerHTML = (E.retiro.activo ? elegible("ent", "retiro", co.entrega, "Retiro en el local", E.retiro.texto, `<span class="precio-op">Gratis</span>`) : "")
      + (E.delivery.activo ? elegible("ent", "delivery", co.entrega, "Delivery", E.delivery.texto, `<span class="precio-op" style="font-weight:600;color:var(--texto-suave)">según distancia</span>`) : "");
    cont.onclick = e => { const b = e.target.closest("[data-ent]"); if (!b) return; co.entrega = b.dataset.ent; guardarCo(); pintarEntrega(); pintarResumen(); };
    const d = $("#c-delivery");
    if (co.entrega !== "delivery") { d.innerHTML = E.retiro.activo ? `<div class="elegido">${I.lugar.replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px;fill:none;stroke:currentColor;stroke-width:1.8;margin-right:6px"')}Retiras en <b>${esc(N.direccion)}</b></div>` : ""; return; }
    const comunas = comunasDelivery();
    d.innerHTML = `<label class="campo"><span>Comuna</span><select id="c-comuna" required>
        <option value="" ${co.comuna ? "" : "selected"} disabled>Elige tu comuna</option>
        ${[...comunas, OTRA_COMUNA].map(c => `<option ${c === co.comuna ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></label>
      <div class="campo"><label for="c-direccion"><span>Calle y número</span></label>
        <div class="dir-calc"><input id="c-direccion" autocomplete="address-line1" placeholder="Ej: Pajaritos 2000" value="${esc(co.direccion)}" required><button type="button" class="boton secundario" id="c-calcular">Calcular delivery</button></div></div>
      <div id="c-ruta" aria-live="polite"></div>
      <label class="campo"><span>Depto, block o referencia <small>(opcional)</small></span><input id="c-referencia" value="${esc(co.referencia)}"></label>`;
    pintarRuta();
    const reiniciar = () => { if (co.km || co.cotizar) { co.km = 0; co.destino = null; co.cands = []; co.cotizar = false; co.zona = ""; pintarRuta(); pintarResumen(); } };
    $("#c-direccion").addEventListener("input", e => {
      co.direccion = e.target.value; e.target.removeAttribute("aria-invalid"); quitarError(e.target);
      reiniciar(); guardarCo();
    });
    $("#c-comuna").addEventListener("change", e => {
      co.comuna = e.target.value; e.target.removeAttribute("aria-invalid"); quitarError(e.target);
      reiniciar(); guardarCo();
      if (co.direccion.trim().length >= 4) calcularDelivery(); else pintarRuta();
    });
    $("#c-direccion").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); calcularDelivery(); } });
    $("#c-calcular").addEventListener("click", calcularDelivery);
    $("#c-referencia").addEventListener("input", e => { co.referencia = e.target.value; guardarCo(); });
  }
  function pintarRuta(estado) {
    const box = $("#c-ruta"); if (!box) return;
    const e = ENV(), E = T.entrega.delivery;
    if (estado === "buscando") { box.innerHTML = `<div class="ruta-caja">Buscando tu dirección y calculando la ruta…</div>`; return; }
    if (estado === "noencontrada") { box.innerHTML = `<div class="ruta-caja error-caja"><span>No encontramos esa dirección en ${esc(co.comuna)}. Revisa la calle, el número y que la comuna sea la correcta.</span><button type="button" class="enlace" data-cotizar>No la encuentro: cotízame por WhatsApp</button></div>`; return; }
    if (estado === "error") { box.innerHTML = `<div class="ruta-caja error-caja"><span>No pudimos calcular la ruta en este momento.</span><button type="button" class="enlace" data-reintentar>Intentar de nuevo</button><button type="button" class="enlace" data-cotizar>Cotízame por WhatsApp</button></div>`; return; }
    if (co.cotizar) { box.innerHTML = `<div class="ruta-caja"><b>Delivery por cotizar</b><span>${esc(E.textoCotizar)}</span></div>`; return; }
    if (!co.km) { box.innerHTML = co.direccion.trim() ? `<p class="letra-chica" style="text-align:left;margin:0">Toca <b>Calcular delivery</b> para ver el valor.</p>` : ""; return; }
    const d = co.destino || {}, cands = co.cands || [];
    box.innerHTML = `<div class="ruta-caja ok"><div class="ruta-precio"><span>Delivery a ${esc(d.comuna || "tu dirección")}</span><b>${clp(costoEnvio(co.km))}</b></div>
      <span>${n1(co.km)} km de ida desde nuestro local${d.aprox ? " (aprox.)" : ""}, hasta ${esc(d.nombre || co.direccion)}.</span>
      ${cands.length > 1 ? `<label class="campo"><span>¿No es esa dirección? Elige la correcta</span><select id="c-cand">${cands.map((x, i) => `<option value="${i}" ${x.lat === d.lat && x.lon === d.lon ? "selected" : ""}>${esc(x.nombre)}</option>`).join("")}</select></label>` : ""}</div>`;
    const sel = $("#c-cand"); if (sel) sel.onchange = ev => usarDestino(co.cands[+ev.target.value]);
  }
  let calculando = false;
  async function calcularDelivery() {
    if (calculando) return;
    const inp = $("#c-direccion"), q = co.direccion.trim(), sc = $("#c-comuna");
    if (!co.comuna) { marcarError(sc, "Elige tu comuna"); sc.focus(); return; }
    if (q.length < 4) { marcarError(inp, "Escribe la calle y el número"); inp.focus(); return; }
    if (co.comuna === OTRA_COMUNA) { co.cotizar = true; co.km = 0; co.cands = []; co.destino = null; co.zona = ""; co.dirCalculada = claveDir(); guardarCo(); pintarRuta(); pintarResumen(); return; }
    calculando = true; const b = $("#c-calcular"); b.disabled = true; pintarRuta("buscando");
    try {
      const clave = claveDir(), cands = await buscarDireccion(q, co.comuna);
      if (claveDir() !== clave) { pintarRuta(); return; }   // cambió la dirección mientras buscaba
      if (!cands.length) { pintarRuta("noencontrada"); return; }
      co.cands = cands; await usarDestino(cands[0], clave);
    } catch (e) { pintarRuta("error"); }
    finally { calculando = false; if ($("#c-calcular")) $("#c-calcular").disabled = false; }
  }
  async function usarDestino(d, clave = claveDir()) {
    pintarRuta("buscando");
    const r = await rutaHasta(d);
    if (claveDir() !== clave) { pintarRuta(); return; }
    co.destino = { nombre: d.nombre, comuna: d.comuna, lat: d.lat, lon: d.lon, aprox: r.aprox };
    co.km = Math.round(r.km * 10) / 10; co.dirCalculada = claveDir(); co.zona = co.comuna || d.comuna || "";
    co.cotizar = co.km > (+ENV().maxKm || 30);
    if (co.cotizar) co.km = 0;
    $("#c-direccion").removeAttribute("aria-invalid"); quitarError($("#c-direccion")); guardarCo(); pintarRuta(); pintarResumen();
    if (co.cotizar) $("#c-ruta").insertAdjacentHTML("afterbegin", `<p class="letra-chica" style="text-align:left;margin:0 0 8px">Tu dirección está a más de ${ENV().maxKm} km, así que te cotizamos el delivery aparte.</p>`);
  }
  function pintarCal() {
    if ($("#c-nota-fecha")) $("#c-nota-fecha").innerHTML = notaFecha(primeraFecha());
    const cal = $("#c-cal"), [y, m] = co.mes.split("-").map(Number), primero = new Date(y, m - 1, 1);
    const offset = (primero.getDay() + 6) % 7, diasMes = new Date(y, m, 0).getDate();
    const mesTxt = primero.toLocaleDateString("es-CL", { month: "long" });
    const nombreMes = mesTxt.charAt(0).toUpperCase() + mesTxt.slice(1) + " " + y;
    const minMes = (primeraFecha() || hoy()).slice(0, 7), maxMes = fechaMax().slice(0, 7);
    let celdas = "";
    for (let i = 0; i < offset; i++) celdas += `<span class="cal-dia vacio-dia" aria-hidden="true"></span>`;
    for (let d = 1; d <= diasMes; d++) {
      const s = `${y}-${pad(m)}-${pad(d)}`, ok = disponible(s), esp = especial(s);
      celdas += `<button type="button" class="cal-dia ${s === hoy() ? "hoy" : ""} ${esp ? "especial" : ""}" data-dia="${s}" ${ok ? "" : "disabled"} aria-pressed="${s === co.fecha}" aria-label="${esc(fechaLarga(s))}${esp ? ", " + esc(esp.nombre) : ""}${ok ? "" : ", no disponible"}"${esp ? ` title="${esc(esp.nombre)}${agendaCerrada(s) ? " · agenda cerrada" : ""}"` : ""}>${d}</button>`;
    }
    cal.innerHTML = `<div class="cal-cabeza"><button type="button" data-mes="-1" aria-label="Mes anterior" ${co.mes <= minMes ? "disabled" : ""}>${I.atras}</button><b aria-live="polite">${esc(nombreMes)}</b><button type="button" data-mes="1" aria-label="Mes siguiente" ${co.mes >= maxMes ? "disabled" : ""}>${I.adelante}</button></div>
      <div class="cal-grilla">${["L", "M", "M", "J", "V", "S", "D"].map(d => `<span class="cal-dia-nombre" aria-hidden="true">${d}</span>`).join("")}${celdas}</div>
      <div class="cal-nota"><span>Los días tachados no están disponibles.${hayAgenda() ? ' Los días con <i class="cal-punto"></i> son de agenda especial.' : ""}</span></div>`;
    cal.onclick = e => {
      const b = e.target.closest("button"); if (!b || b.disabled) return;
      if (b.dataset.mes) { const d = new Date(y, m - 1 + Number(b.dataset.mes), 1); co.mes = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`; guardarCo(); pintarCal(); return; }
      if (b.dataset.dia) { co.fecha = b.dataset.dia; if (!horasDe(co.fecha).includes(co.hora)) co.hora = ""; guardarCo(); pintarCal(); pintarHoras(); pintarResumen(); quitarError($("#c-cal")); $(`[data-dia="${co.fecha}"]`).focus(); }
    };
  }
  function pintarHoras() {
    const h = $("#c-horas");
    if (!co.fecha) { h.innerHTML = `<div class="elegido" style="background:var(--fondo)">${I.calendario.replace("<svg", '<svg style="width:18px;height:18px;vertical-align:-3px;fill:none;stroke:currentColor;stroke-width:1.8;margin-right:6px"')}Primero elige un día en el calendario.</div>`; return; }
    h.innerHTML = `<div class="bloque-titulo" style="margin:0;display:block">Hora de ${co.entrega === "delivery" ? "entrega" : "retiro"}<small style="display:block">${esc(fechaLarga(co.fecha))}</small></div>
      <div class="horas" role="radiogroup" aria-label="Hora">${horasDe(co.fecha).map(x => `<button type="button" class="hora num" data-hora="${esc(x)}" aria-pressed="${x === co.hora}">${esc(x)}</button>`).join("")}</div>
      ${co.hora ? `<div class="elegido">Tu reserva: <b>${esc(fechaLarga(co.fecha))}, ${esc(co.hora)}</b></div>` : ""}`;
    h.onclick = e => { const b = e.target.closest("[data-hora]"); if (!b) return; co.hora = b.dataset.hora; guardarCo(); pintarHoras(); pintarResumen(); quitarError($("#c-horas")); };
  }
  function pintarPagos() {
    const p = $("#c-pago");
    p.innerHTML = T.pagos.map(x => elegible("pago", x.id, co.pago, x.nombre, x.descripcion, "", !x.activo, !x.activo ? (x.proximamente || "No disponible") : "")).join("");
    p.onclick = e => { const b = e.target.closest("[data-pago]"); if (!b || b.disabled) return; co.pago = b.dataset.pago; guardarCo(); pintarPagos(); pintarResumen(); };
  }
  function pintarResumen() {
    const del = costoDelivery(), sub = subtotal(), tot = sub + (del || 0);
    $("#c-resumen").innerHTML = `<div style="display:flex;justify-content:space-between;align-items:baseline"><h2>Tu pedido</h2><button type="button" class="enlace" id="c-editar">Editar</button></div>
      <div class="resumen-items">${carrito.map(l => { const p = prod(l.id); return `<div class="resumen-item">${foto(p, "")}<div>${l.cant > 1 ? `<b>${l.cant}×</b> ` : ""}${esc(p.nombre)}${l.hoy ? ' <span class="pill-hoy">hoy</span>' : ""}<small>${esc(detalleLinea(l))}</small></div><b>${clp(precioLinea(l))}</b></div>`; }).join("")}</div>
      <div class="total-linea"><span>Subtotal</span><span>${clp(sub)}</span></div>
      <div class="total-linea"><span>${co.entrega === "delivery" ? "Delivery" + (co.zona && co.km ? " · " + esc(co.zona) : "") : "Retiro en local"}</span><span>${co.entrega !== "delivery" ? "Gratis" : del === null ? "Por cotizar" : co.km ? clp(del) : "Calcula tu dirección"}</span></div>
      <div class="total-linea grande"><span>Total</span><span>${clp(tot)}${del === null ? "*" : ""}</span></div>
      ${del === null ? `<p class="letra-chica" style="text-align:left;margin-top:-8px">* Más el valor del delivery, que te confirmamos por WhatsApp.</p>` : ""}
      ${co.fecha && co.hora ? `<div class="elegido" style="font-size:.9rem">${I.calendario.replace("<svg", '<svg style="width:17px;height:17px;vertical-align:-3px;fill:none;stroke:currentColor;stroke-width:1.8;margin-right:6px"')}<b>${esc(fechaLarga(co.fecha))}</b>, ${esc(co.hora)}</div>` : ""}
      <button type="submit" class="boton ancho" id="c-confirmar">Confirmar reserva</button>
      <p class="letra-chica">${co.pago === "transferencia" ? `Al confirmar verás los datos para transferir. Tendrás ${plazoHoras()} horas para hacerlo.` : "Al confirmar te escribiremos por WhatsApp para coordinar."}</p>`;
    $("#c-editar").onclick = abrirCarrito;
  }
  function marcarError(el, msj) { if (!el) return; el.setAttribute("aria-invalid", "true"); quitarError(el); const p = document.createElement("p"); p.className = "error"; p.dataset.err = "1"; p.textContent = msj; const c = el.closest(".campo"); if (c) c.appendChild(p); else el.after(p); }
  function quitarError(el) { if (!el) return; const c = el.closest(".campo"); const n = c ? c.querySelector("[data-err]") : el.nextElementSibling; if (n && n.dataset.err) n.remove(); }
  let enviando = false;
  async function confirmar() {
    if (enviando) return;
    $$("[data-err]").forEach(x => x.remove());
    const errores = [];
    if (co.nombre.trim().length < 2) errores.push([$("#c-nombre"), "Escribe tu nombre"]);
    if (co.telefono.replace(/\D/g, "").length < 8) errores.push([$("#c-telefono"), "Escribe un teléfono válido"]);
    if (co.email && !/^\S+@\S+\.\S+$/.test(co.email)) errores.push([$("#c-email"), "Revisa el correo"]);
    if (co.entrega === "delivery") {
      if (!co.comuna) errores.push([$("#c-comuna"), "Elige tu comuna"]);
      if (co.direccion.trim().length < 4) errores.push([$("#c-direccion"), "Escribe la calle y el número"]);
      else if (!co.comuna) {}
      else if (!deliveryListo()) errores.push([$("#c-direccion"), "Toca “Calcular delivery” para ver el valor del envío"]);
    }
    if (!co.fecha || !disponible(co.fecha)) errores.push([$("#c-cal"), "Elige un día disponible"]);
    else if (!co.hora) errores.push([$("#c-horas"), "Elige una hora"]);
    if (!co.pago) errores.push([$("#c-pago"), "Elige cómo pagar"]);
    errores.push(...erroresDoc());
    if (errores.length) {
      errores.forEach(([el, m]) => marcarError(el, m));
      const primero = errores[0][0]; primero.scrollIntoView({ behavior: "smooth", block: "center" });
      if (primero.focus && /INPUT|SELECT|TEXTAREA/.test(primero.tagName)) setTimeout(() => primero.focus({ preventScroll: true }), 300);
      aviso(errores.length === 1 ? errores[0][1] : `Faltan ${errores.length} datos por completar`);
      return;
    }
    const del = costoDelivery(), doc = datosDoc();
    const pedido = {
      codigo: "DM-" + Date.now().toString(36).slice(-5).toUpperCase(),
      creado: new Date().toISOString(),
      cliente: { nombre: co.nombre.trim(), telefono: co.telefono.trim(), email: co.email.trim() },
      entrega: co.entrega, zona: co.entrega === "delivery" ? (co.cotizar ? "Por cotizar" : co.zona) : "",
      km: co.entrega === "delivery" && !co.cotizar ? co.km : "",
      destino: co.entrega === "delivery" && co.destino && !co.cotizar ? { lat: co.destino.lat, lon: co.destino.lon } : null,
      direccion: co.entrega === "delivery" ? [co.direccion.trim(), co.comuna === OTRA_COMUNA ? "" : co.comuna, co.referencia.trim()].filter(Boolean).join(", ") : "",
      fecha: co.fecha, hora: co.hora, pago: co.pago,
      // el documento va también en las notas, así aparece en la planilla, la app y el aviso sin cambiar el script
      notas: [textoDoc(doc), co.notas.trim()].filter(Boolean).join(" | "), documento: doc,
      items: carrito.map(l => { const p = prod(l.id), o = p.opciones[l.op]; return { id: p.id, nombre: p.nombre, opcion: p.opciones.length > 1 ? o.nombre : "", opcionNombre: o.nombre, cant: l.cant, precio: o.precio, mensaje: l.mensaje || "", hoy: !!l.hoy, stock: stockLinea(l) }; }),
      subtotal: subtotal(), delivery: del, total: subtotal() + (del || 0),
      plazo: co.pago === "transferencia" ? new Date(Date.now() + plazoHoras() * 3600e3).toISOString() : ""
    };
    // Enviar a la planilla (o guardar en modo prueba)
    const btn = $("#c-confirmar"); enviando = true; btn.disabled = true; btn.textContent = "Enviando tu reserva…";
    let res;
    try { res = await API.enviarPedido(pedido); } catch (e) { res = { ok: false, error: "red" }; }
    if (!res.ok && res.error !== "red") enviando = false;
    if (!res.ok && res.error === "stock") {
      btn.disabled = false; btn.textContent = "Confirmar reserva";
      aviso("Se acaba de agotar un producto para hoy. Revisa tu pedido.", "Ver pedido", abrirCarrito);
      cargarHoy(); return;
    }
    if (!res.ok && res.error !== "red") { btn.disabled = false; btn.textContent = "Confirmar reserva"; aviso("No pudimos enviar la reserva. Intenta de nuevo."); return; }
    pedido.enviado = API.remoto && res.ok; // true = ya le llegó el aviso a la pastelería
    guardar("dm-ultimo-pedido", pedido);
    const hist = leer("dm-mis-pedidos", []); hist.unshift(pedido); guardar("dm-mis-pedidos", hist.slice(0, 20));
    if (carrito.some(l => l.hoy)) cargarHoy();
    carrito = []; guardarCarrito();
    Object.assign(co, { fecha: "", hora: "", notas: "", mes: "" }); guardarCo();
    location.hash = "#/gracias/" + pedido.codigo;
    enviando = false;
  }

  function textoWhatsapp(p) {
    const pg = T.pagos.find(x => x.id === p.pago) || {};
    const l = [`¡Hola ${N.nombre}! Quiero confirmar mi reserva *${p.codigo}*:`, ""];
    p.items.forEach(i => { l.push(`• ${i.cant} × ${i.nombre}${i.opcion ? " (" + i.opcion + ")" : ""}${i.hoy ? " [listo hoy]" : ""} — ${clp(i.precio * i.cant)}`); if (i.mensaje) l.push(/^Sabores:/.test(i.mensaje) ? `   ${i.mensaje}` : `   Mensaje: “${i.mensaje}”`); });
    l.push("");
    l.push(p.entrega === "delivery" ? `🛵 Delivery${p.zona ? " a " + p.zona : ""}${p.km ? " (" + p.km + " km)" : ""}: ${p.direccion}` : `🏠 Retiro en el local`);
    l.push(`📅 ${fechaLarga(p.fecha)}, ${p.hora}`);
    l.push(`💳 Pago: ${pg.nombre || p.pago}`);
    l.push("");
    l.push(`Subtotal: ${clp(p.subtotal)}`);
    if (p.entrega === "delivery") l.push(`Delivery: ${p.delivery === null ? "por cotizar" : clp(p.delivery)}`);
    l.push(`*Total: ${clp(p.total)}${p.delivery === null ? " + delivery" : ""}*`);
    l.push("", `Nombre: ${p.cliente.nombre}`, `Teléfono: ${p.cliente.telefono}`);
    if (p.notas) l.push(`Comentarios: ${p.notas}`);
    return l.join("\n");
  }
  const plazoHoras = () => +((T.pagos.find(x => x.id === "transferencia") || {}).plazoHoras) || 2;
  const horaCorta = s => { const d = new Date(s); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  function paginaGracias(codigo) {
    const p = leer("dm-mis-pedidos", []).find(x => x.codigo === codigo) || leer("dm-ultimo-pedido", null);
    if (!p) return paginaNoEncontrada();
    const pg = T.pagos.find(x => x.id === p.pago) || {}, trans = p.pago === "transferencia" && pg.datos;
    const wspCliente = p.enviado
      ? (trans ? `Hola ${N.nombre}! Te envío el comprobante de transferencia de mi reserva ${p.codigo} por ${clp(p.total)}.` : `Hola ${N.nombre}! Te escribo por mi reserva ${p.codigo}.`)
      : textoWhatsapp(p);
    const titulo = trans ? "¡Reserva recibida! Solo falta tu transferencia" : p.enviado ? "¡Recibimos tu reserva!" : "¡Ya casi está lista!";
    const bajada = trans
      ? `Tienes <b>${plazoHoras()} horas</b> para transferir, hasta las <b>${esc(horaCorta(p.plazo || p.creado))}</b>. Copia los datos con calma: esta página queda guardada en tu teléfono.`
      : p.enviado ? `Te escribiremos desde el WhatsApp <b>${esc(N.telefono)}</b> para confirmar tu pedido.`
      : "Para confirmar tu reserva, envíanos el pedido por WhatsApp con el botón de abajo. Ya va escrito, solo tienes que enviarlo.";
    const botonWsp = T.pedidos.whatsapp !== false ? `<a class="boton whatsapp ancho" href="${linkWsp(wspCliente)}" target="_blank" rel="noopener">${I.whatsapp}${p.enviado ? (trans ? "Ya transferí: enviar comprobante" : "Escribirnos por WhatsApp") : (trans ? "Ya transferí: enviar pedido y comprobante" : "Enviar pedido por WhatsApp")}</a>` : "";
    return `<section class="gracias"><div class="contenedor gracias-in">
      <div class="gracias-icono">${I.check}</div>
      <h1>${titulo}</h1>
      <p class="bajada">${bajada}</p>

      ${trans ? `<div class="tarjeta tarjeta-transferencia">
        <div class="plazo" data-plazo="${esc(p.plazo || "")}"><span>Tiempo para transferir</span><b class="num" id="cuenta">--:--:--</b></div>
        <div class="monto"><span>Monto a transferir</span><b class="num">${clp(p.total)}</b><button type="button" class="copiar" data-copiar="${Math.round(p.total)}">Copiar monto</button></div>
        ${p.delivery === null ? `<p class="letra-chica" style="text-align:left">Más el delivery, que te confirmaremos por WhatsApp.</p>` : ""}
        <div class="tabla-datos">${pg.datos.map(([k, v]) => `<div><span>${esc(k)}</span><span>${esc(v)}<button type="button" class="copiar" data-copiar="${esc(v)}">Copiar</button></span></div>`).join("")}</div>
        <button type="button" class="boton secundario" data-copiar="${esc(pg.datos.map(([k, v]) => k + ": " + v).join("\n") + "\nMonto: " + clp(p.total))}">Copiar todos los datos</button>
        <p class="letra-chica" style="text-align:left">Si no recibimos el pago dentro del plazo, la reserva se libera.</p>
        ${botonWsp}
        ${p.enviado ? `<p class="letra-chica">Cuando confirmemos tu pago te escribiremos desde el <b>${esc(N.telefono)}</b>.</p>` : ""}
      </div>` : `<div class="acciones-gracias">${botonWsp}</div>`}
      ${pg.link ? `<div class="acciones-gracias"><a class="boton ancho" href="${esc(pg.link)}" target="_blank" rel="noopener">Pagar ahora con ${esc(pg.nombre)}</a></div>` : ""}
      ${p.pago === "efectivo" ? `<div class="tarjeta"><h2>Pago en efectivo</h2><p style="color:var(--texto-suave)">Pagas ${clp(p.total)} al ${p.entrega === "delivery" ? "recibir tu pedido" : "retirar"}. Si puedes, lleva el monto justo.</p></div>` : ""}

      <div class="tarjeta"><h2>Resumen · ${esc(p.codigo)}</h2>
        <div class="tabla-datos">
          ${p.items.map(i => `<div><span>${i.cant} × ${esc(i.nombre)}${i.opcion ? " · " + esc(i.opcion) : ""}${i.mensaje ? `<br><small>“${esc(i.mensaje)}”</small>` : ""}</span><span class="num">${clp(i.precio * i.cant)}</span></div>`).join("")}
          <div><span>${p.entrega === "delivery" ? "Delivery" + (p.zona ? " · " + esc(p.zona) : "") : "Retiro en el local"}</span><span>${p.entrega !== "delivery" ? "Gratis" : p.delivery === null ? "Por cotizar" : clp(p.delivery)}</span></div>
          <div><span><b style="color:var(--texto)">Total</b></span><span class="num" style="font-size:1.15rem">${clp(p.total)}</span></div>
          <div><span>Fecha</span><span>${esc(fechaLarga(p.fecha))}, ${esc(p.hora)}</span></div>
          ${p.entrega === "delivery" ? `<div><span>Dirección</span><span>${esc(p.direccion)}</span></div>` : `<div><span>Retiro en</span><span>${esc(N.direccion)}</span></div>`}
          <div><span>Pago</span><span>${esc(pg.nombre || p.pago)}</span></div>
        </div></div>
      <p style="text-align:center;margin-top:28px"><a class="enlace" href="#/catalogo">Seguir viendo el catálogo</a></p>
    </div></section>`;
  }
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-copiar]"); if (!b) return;
    const t = b.dataset.copiar, ok = () => aviso("Copiado");
    if (navigator.clipboard) navigator.clipboard.writeText(t).then(ok, () => aviso("No se pudo copiar"));
    else { const ta = Object.assign(document.createElement("textarea"), { value: t }); document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); ok(); } catch (er) {} ta.remove(); }
  });

  // Cuenta regresiva del plazo para transferir
  let reloj = null;
  function activarGracias() {
    const el = $("[data-plazo]"); if (!el || !el.dataset.plazo) return;
    const fin = new Date(el.dataset.plazo).getTime(), b = $("#cuenta");
    const tic = () => {
      const s = Math.max(0, Math.round((fin - Date.now()) / 1000));
      b.textContent = s ? `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}` : "Plazo vencido";
      el.classList.toggle("urgente", s > 0 && s < 1800); el.classList.toggle("vencido", !s);
      if (!s) clearInterval(reloj);
    };
    tic(); reloj = setInterval(tic, 1000);
  }

  /* ------------------------------------------------------------------
     Panel de la pastelería (#/admin): pedidos, pagos y stock de hoy
     ------------------------------------------------------------------ */
  const adm = { clave: leer("dm-admin-clave", ""), tab: "pedidos", filtro: "nuevos", pedidos: null, cargando: false, error: "", foco: "", stock: null, buscar: "" };
  function telCliente(t) { let d = String(t || "").replace(/\D/g, ""); if (d.length === 9 && d[0] === "9") d = "56" + d; else if (d.length === 8) d = "569" + d; return d; }
  const wspA = (tel, txt) => `https://wa.me/${telCliente(tel)}?text=${encodeURIComponent(txt)}`;
  const fechaHoraCorta = s => { const d = new Date(s); return d.toLocaleDateString("es-CL", { day: "numeric", month: "short" }) + " " + pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  function textoConfirmacion(p) {
    const nom = (p.cliente.nombre || "").split(" ")[0];
    const l = [`¡Hola ${nom}! Te escribimos de ${N.nombre} 🍰`, ""];
    l.push(p.pago === "transferencia" ? `Recibimos tu transferencia y tu reserva *${p.codigo}* está confirmada ✅` : `Tu reserva *${p.codigo}* está confirmada ✅`, "");
    p.items.forEach(i => { l.push(`• ${i.cant} × ${i.nombre}${i.opcion ? " (" + i.opcion + ")" : ""}`); if (i.mensaje) l.push(`   Mensaje: “${i.mensaje}”`); });
    l.push("", `📅 ${fechaLarga(p.fecha)}, ${p.hora}`);
    l.push(p.entrega === "delivery" ? `🛵 Delivery a: ${p.direccion}${p.delivery === null ? " (valor del delivery: $____)" : ""}` : `🏠 Retiro en ${N.direccion}`);
    l.push(`💰 Total: ${clp(p.total)}${p.pago === "efectivo" ? ` (pagas en efectivo al ${p.entrega === "delivery" ? "recibir" : "retirar"})` : " · pagado"}`);
    l.push("", "Cualquier duda, escríbenos por aquí. ¡Gracias por preferirnos!");
    return l.join("\n");
  }
  function errorPanel(j) {
    if (j.error === "bloqueado") return `Demasiadas claves incorrectas. El panel quedó bloqueado por ${j.minutos || 15} minutos.`;
    if (j.error === "clave") return "Clave incorrecta.";
    return "No se pudo completar. Revisa internet e intenta de nuevo.";
  }
  // si la clave dejó de servir mientras el panel estaba abierto, volver a pedirla
  function falloPanel(j) {
    if (j.error === "clave" || j.error === "bloqueado") { adm.clave = ""; guardar("dm-admin-clave", ""); adm.error = errorPanel(j); pintarAdmin(); }
    aviso(errorPanel(j));
  }
  function paginaAdmin(codigo) { adm.foco = codigo || ""; if (codigo) adm.filtro = "todos"; return `<section class="admin"><div class="contenedor" id="admin"></div></section>`; }
  function activarAdmin() { pintarAdmin(); if (!API.remoto || adm.clave) cargarPedidos(); }
  async function cargarPedidos() {
    adm.cargando = true; pintarAdmin();
    try {
      const j = await API.pedidos(adm.clave);
      if (j.ok) { adm.pedidos = j.pedidos || []; adm.error = ""; }
      else {
        adm.error = errorPanel(j);
        if (j.error === "clave" || j.error === "bloqueado") { adm.clave = ""; guardar("dm-admin-clave", ""); }
      }
    } catch (e) { adm.error = "Sin conexión. Revisa internet e intenta de nuevo."; }
    adm.cargando = false; pintarAdmin();
    if (adm.foco) { const el = $(`[data-pedido="${CSS.escape(adm.foco)}"]`); if (el) el.scrollIntoView({ block: "center" }); }
  }
  async function cargarStockAdmin() {
    adm.stock = null; pintarAdmin();
    let items = [];
    try { items = await API.hoy(); } catch (e) {}
    adm.stock = {}; normalizarHoy(items).forEach(x => adm.stock[x.clave] = x.stock);
    pintarAdmin();
  }
  function tarjetaAdmin(p) {
    const est = p.estado || "Nuevo", trans = p.pago === "transferencia", pg = T.pagos.find(x => x.id === p.pago) || {};
    const vencido = trans && est === "Nuevo" && p.plazo && new Date(p.plazo) < new Date();
    const acciones = [];
    if (est === "Nuevo") acciones.push(`<a class="boton chico" href="${wspA(p.cliente.telefono, textoConfirmacion(p))}" target="_blank" rel="noopener" data-estado="Confirmado" data-codigo="${esc(p.codigo)}">${I.check}${trans ? "Transferencia recibida · confirmar" : "Confirmar pedido"}</a>`);
    if (est === "Confirmado") acciones.push(`<button type="button" class="boton chico" data-estado="Entregado" data-codigo="${esc(p.codigo)}">Marcar entregado</button>`);
    acciones.push(`<a class="boton chico secundario" href="${wspA(p.cliente.telefono, `¡Hola ${(p.cliente.nombre || "").split(" ")[0]}! Te escribimos de ${N.nombre} por tu reserva ${p.codigo}.`)}" target="_blank" rel="noopener">${I.whatsapp}Escribir al cliente</a>`);
    if (est === "Nuevo" || est === "Confirmado") acciones.push(`<button type="button" class="quitar" data-estado="Cancelado" data-codigo="${esc(p.codigo)}" data-doble>Cancelar pedido</button>`);
    if (est === "Cancelado" || est === "Entregado") acciones.push(`<button type="button" class="quitar" data-estado="Nuevo" data-codigo="${esc(p.codigo)}">Volver a “Nuevo”</button>`);
    return `<article class="adm-pedido ${adm.foco === p.codigo ? "foco" : ""}" data-pedido="${esc(p.codigo)}">
      <div class="adm-cab"><b class="num">${esc(p.codigo)}</b><span class="estado e-${esc(est.toLowerCase())}">${esc(est)}</span><small>recibido ${esc(fechaHoraCorta(p.creado))}</small></div>
      <div class="adm-cliente"><b>${esc(p.cliente.nombre)}</b> · <a href="tel:${esc(p.cliente.telefono)}">${esc(p.cliente.telefono)}</a></div>
      <ul class="adm-items">${p.items.map(i => `<li>${i.cant} × ${esc(i.nombre)}${i.opcion ? ` <span>(${esc(i.opcion)})</span>` : ""}${i.hoy ? ' <span class="pill-hoy">hoy</span>' : ""}${i.mensaje ? `<br><small>“${esc(i.mensaje)}”</small>` : ""}</li>`).join("")}</ul>
      <div class="adm-datos">
        <span>${I.calendario}<b>${esc(fechaLarga(p.fecha))}, ${esc(p.hora)}</b></span>
        <span>${p.entrega === "delivery" ? I.moto + "Delivery" + (p.zona ? " · " + esc(p.zona) : "") + (p.direccion ? " · " + esc(p.direccion) : "") : I.lugar + "Retiro en el local"}</span>
        <span>${I.bolsa}${esc(pg.nombre || p.pago)} · <b>${clp(p.total)}</b>${p.delivery === null ? " + delivery por cotizar" : ""}</span>
      </div>
      ${p.revisar ? `<div class="adm-revisar"><b>⚠️ Revisar antes de confirmar</b><span>${esc(p.revisar)}</span></div>` : ""}
      ${trans && est === "Nuevo" && p.plazo ? `<div class="adm-plazo ${vencido ? "vencido" : ""}">${vencido ? "Plazo para transferir vencido (" + esc(horaCorta(p.plazo)) + ")" : "Esperando transferencia · plazo hasta las " + esc(horaCorta(p.plazo))}</div>` : ""}
      ${p.notas ? `<p class="adm-notas">“${esc(p.notas)}”</p>` : ""}
      <div class="adm-acciones">${acciones.join("")}</div>
    </article>`;
  }
  function filaStockAdmin(k, nombre, extra, S) {
    const v = S[k] || 0;
    return `<div class="adm-op ${v > 0 ? "con" : ""}"><span>${esc(nombre)} <small>${esc(extra)}</small></span><div class="cantidad chica"><button type="button" data-st="${esc(k)}" data-d="-1" ${v ? "" : "disabled"} aria-label="Quitar uno de ${esc(nombre)}">−</button><output class="num">${v}</output><button type="button" data-st="${esc(k)}" data-d="1" aria-label="Agregar uno de ${esc(nombre)}">+</button></div></div>`;
  }
  // Cajas ya armadas: cada combinación de sabores es una fila de stock
  adm.caja = adm.caja || {};
  function cajasAdmin(p, S) {
    const o = p.opciones[0], pref = p.id + "|" + o.nombre + SEP, sel = adm.caja[p.id] || (adm.caja[p.id] = p.sabores.opciones.map(() => 0));
    const t = sel.reduce((a, b) => a + b, 0), n = p.sabores.cantidad;
    const filas = Object.keys(S).filter(k => k.startsWith(pref)).map(k => filaStockAdmin(k, k.slice(pref.length), clp(o.precio), S)).join("");
    return `${filas || `<p class="letra-chica" style="text-align:left;margin:6px 0">No hay cajas armadas para hoy.</p>`}
      <div class="adm-caja"><span class="letra-chica" style="text-align:left;margin:0">Agregar una caja ya armada (${t} de ${n}):</span>
        <div class="adm-caja-sab">${p.sabores.opciones.map((s, i) => `<span class="adm-chip ${sel[i] ? "con" : ""}">${esc(sabNom(s))}<button type="button" data-cs="${esc(p.id)}|${i}" data-d="-1" ${sel[i] ? "" : "disabled"} aria-label="Quitar ${esc(sabNom(s))}">−</button><b>${sel[i]}</b><button type="button" data-cs="${esc(p.id)}|${i}" data-d="1" ${t >= n ? "disabled" : ""} aria-label="Agregar ${esc(sabNom(s))}">+</button></span>`).join("")}</div>
        <button type="button" class="boton chico" data-caja-add="${esc(p.id)}" ${t === n ? "" : "disabled"}>Agregar caja</button>
        <p class="letra-chica" style="text-align:left;margin:0">Si marcas pasteles sueltos en “Individuales”, los clientes también pueden armar su caja con ellos.</p></div>`;
  }
  function pintarAdmin() {
    const el = $("#admin"); if (!el) return;
    if (API.remoto && !adm.clave) {
      el.innerHTML = `<div class="adm-login tarjeta"><span class="sobretitulo">Panel</span><h1>Hola 👋</h1><p style="color:var(--texto-suave)">Escribe la clave del panel para ver los pedidos y marcar el stock de hoy.</p>
        <form id="adm-login" style="display:grid;gap:12px"><label class="campo"><span>Clave</span><input id="adm-clave" type="password" autocomplete="current-password" required></label>
        ${adm.error ? `<p class="error">${esc(adm.error)}</p>` : ""}<button class="boton" type="submit">Entrar</button></form></div>`;
      $("#adm-login").onsubmit = e => { e.preventDefault(); adm.clave = $("#adm-clave").value.trim(); guardar("dm-admin-clave", adm.clave); cargarPedidos(); };
      return;
    }
    const P = adm.pedidos || [], t = hoy(), m = sumarDias(t, 1);
    const activos = P.filter(p => (p.estado || "Nuevo") !== "Cancelado");
    const n = { nuevos: P.filter(p => (p.estado || "Nuevo") === "Nuevo").length, hoy: activos.filter(p => p.fecha === t && p.estado !== "Entregado").length, man: activos.filter(p => p.fecha === m).length };
    const F = [["nuevos", "Por confirmar"], ["confirmados", "Confirmados"], ["entregados", "Entregados"], ["todos", "Todos"]];
    const filtrar = p => { const e = p.estado || "Nuevo"; return adm.filtro === "nuevos" ? e === "Nuevo" : adm.filtro === "confirmados" ? e === "Confirmado" : adm.filtro === "entregados" ? e === "Entregado" : true; };
    const orden = adm.filtro === "confirmados" ? (a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora) : (a, b) => (b.creado || "").localeCompare(a.creado || "");
    const lista = P.filter(filtrar).sort(orden);
    let cuerpo;
    if (adm.tab === "pedidos") {
      cuerpo = `<div class="stats-adm"><div><b class="num">${n.nuevos}</b><span>por confirmar</span></div><div><b class="num">${n.hoy}</b><span>entregas hoy</span></div><div><b class="num">${n.man}</b><span>entregas mañana</span></div></div>
        <div class="pestanas-in" style="margin:18px 0 14px">${F.map(([k, l]) => `<button type="button" class="pestana" data-filtro="${k}" ${adm.filtro === k ? 'aria-current="page"' : ""}>${l}</button>`).join("")}</div>
        ${adm.cargando && !adm.pedidos ? `<div class="vacio">Cargando pedidos…</div>` : adm.error ? `<div class="vacio"><b>${esc(adm.error)}</b><button class="boton" type="button" data-recargar>Intentar de nuevo</button></div>`
          : lista.length ? `<div class="adm-lista">${lista.map(tarjetaAdmin).join("")}</div>` : `<div class="vacio"><b>Nada por aquí</b><span>No hay pedidos en este filtro.</span></div>`}`;
    } else {
      const q = adm.buscar.trim().toLowerCase(), S = adm.stock;
      const total = S ? Object.values(S).filter(v => v > 0).length : 0;
      cuerpo = S === null ? `<div class="vacio">Cargando stock…</div>` : `
        <p class="bajada" style="margin:0 0 16px">Marca cuántas unidades tienes <b>listas hoy</b>. Se muestran en la página solo durante hoy (${esc(fechaLarga(t))}) y se descuentan solas con cada venta.</p>
        <input type="search" id="adm-buscar" placeholder="Buscar producto" value="${esc(adm.buscar)}" style="margin-bottom:16px" aria-label="Buscar producto">
        <div class="adm-stock">${C.categorias.map(c => { const ps = prodsDe(c.id).filter(p => !q || p.nombre.toLowerCase().includes(q)); if (!ps.length) return "";
          return `<h3 class="adm-cat">${esc(c.nombre)}</h3>${ps.map(p => `<div class="adm-prod"><b>${esc(p.nombre)}</b>${p.sabores ? cajasAdmin(p, S) : p.opciones.map(o => filaStockAdmin(p.id + "|" + o.nombre, o.nombre, clp(o.precio), S)).join("")}</div>`).join("")}`; }).join("")}</div>
        <div class="adm-pie"><span><b class="num">${total}</b> ${total === 1 ? "producto" : "productos"} para hoy</span><button type="button" class="quitar" data-vaciar ${total ? "" : "disabled"}>Dejar todo en 0</button><button type="button" class="boton" data-publicar>Publicar en la página</button></div>`;
    }
    el.innerHTML = `<div class="adm-cabeza"><div><span class="sobretitulo">Panel de ${esc(N.nombre)}</span><h1>${adm.tab === "pedidos" ? "Pedidos" : "Disponible hoy"}</h1></div>
        <div class="adm-botones"><button type="button" class="boton chico secundario" data-recargar>Actualizar</button>${API.remoto ? `<button type="button" class="quitar" data-salir>Salir</button>` : ""}</div></div>
      ${API.remoto ? "" : `<div class="adm-demo"><b>Modo prueba.</b> Todavía no está conectada la planilla, así que los pedidos y el stock se guardan solo en este aparato. Sirve para probar cómo funciona.</div>`}
      <div class="adm-tabs" role="tablist"><button type="button" role="tab" data-tab="pedidos" aria-selected="${adm.tab === "pedidos"}">Pedidos${n.nuevos ? ` <span class="burbuja-in">${n.nuevos}</span>` : ""}</button><button type="button" role="tab" data-tab="hoy" aria-selected="${adm.tab === "hoy"}">Disponible hoy</button></div>
      ${cuerpo}`;
    const b = $("#adm-buscar"); if (b) b.oninput = e => { adm.buscar = e.target.value; const pos = e.target.selectionStart; pintarAdmin(); const nb = $("#adm-buscar"); nb.focus(); nb.setSelectionRange(pos, pos); };
  }
  document.addEventListener("click", async e => {
    const root = e.target.closest("#admin"); if (!root) return;
    const b = e.target.closest("[data-tab],[data-filtro],[data-recargar],[data-salir],[data-estado],[data-st],[data-publicar],[data-vaciar],[data-cs],[data-caja-add]"); if (!b) return;
    if (b.dataset.cs) { const [id, i] = b.dataset.cs.split("|"), sel = adm.caja[id], n = prod(id).sabores.cantidad; const nv = sel[+i] + Number(b.dataset.d); if (nv >= 0 && (Number(b.dataset.d) < 0 || sel.reduce((a, x) => a + x, 0) < n)) sel[+i] = nv; pintarAdmin(); return; }
    if (b.dataset.cajaAdd) {
      const p = prod(b.dataset.cajaAdd), sel = adm.caja[p.id];
      const sab = p.sabores.opciones.map((s, i) => sel[i] ? sabNom(s) + (sel[i] > 1 ? " ×" + sel[i] : "") : "").filter(Boolean).join(", ");
      const k = p.id + "|" + p.opciones[0].nombre + SEP + sab; adm.stock[k] = (adm.stock[k] || 0) + 1; adm.caja[p.id] = sel.map(() => 0); pintarAdmin(); return;
    }
    if (b.dataset.tab) { adm.tab = b.dataset.tab; if (adm.tab === "hoy") cargarStockAdmin(); else pintarAdmin(); return; }
    if (b.dataset.filtro) { adm.filtro = b.dataset.filtro; pintarAdmin(); return; }
    if (b.hasAttribute("data-recargar")) { adm.tab === "hoy" ? cargarStockAdmin() : cargarPedidos(); return; }
    if (b.hasAttribute("data-salir")) { adm.clave = ""; guardar("dm-admin-clave", ""); adm.pedidos = null; pintarAdmin(); return; }
    if (b.dataset.st) { const v = Math.max(0, (adm.stock[b.dataset.st] || 0) + Number(b.dataset.d)); adm.stock[b.dataset.st] = v; pintarAdmin(); return; }
    if (b.hasAttribute("data-vaciar")) { if (!b.dataset.armado) { b.dataset.armado = "1"; b.textContent = "¿Seguro? Toca otra vez"; return; } adm.stock = {}; pintarAdmin(); return; }
    if (b.hasAttribute("data-publicar")) {
      const items = Object.entries(adm.stock).filter(([, v]) => v > 0).map(([k, v]) => { const i = k.indexOf("|"); return { id: k.slice(0, i), opcion: k.slice(i + 1), stock: v }; });
      b.disabled = true; b.textContent = "Publicando…";
      let j; try { j = await API.guardarHoy(adm.clave, items); } catch (er) { j = { ok: false, error: "red" }; }
      if (j.ok) { HOY = normalizarHoy(items); menuHoy(); aviso(items.length ? "Publicado: ya aparece en la página" : "Listo: hoy no se muestra nada"); }
      else falloPanel(j);
      if (b.isConnected) { b.disabled = false; b.textContent = "Publicar en la página"; } return;
    }
    if (b.dataset.estado) {
      if (b.hasAttribute("data-doble") && !b.dataset.armado) { e.preventDefault(); b.dataset.armado = "1"; b.textContent = "¿Seguro? Toca otra vez"; return; }
      const cod = b.dataset.codigo, est = b.dataset.estado, p = (adm.pedidos || []).find(x => x.codigo === cod);
      // si es un link a WhatsApp, se abre igual (no se bloquea)
      let j; try { j = await API.estado(adm.clave, cod, est); } catch (er) { j = { ok: false, error: "red" }; }
      if (j.ok) { if (p) p.estado = est; pintarAdmin(); aviso(`${cod}: ${est.toLowerCase()}`); }
      else falloPanel(j);
    }
  });

  /* ------------------------------------------------------------------
     Simulación (#/simular): arma un pedido al azar para probar
     ------------------------------------------------------------------ */
  const telBonito = d => `+${d.slice(0, 2)} ${d.slice(2, 3)} ${d.slice(3, 7)} ${d.slice(7)}`;
  function simular(num) {
    const tel = telCliente(num || "993062865");
    guardar("dm-prueba", { negocio: tel });
    const azar = a => a[Math.floor(Math.random() * a.length)];
    const elegidos = C.productos.filter(p => p.disponible !== false).sort(() => Math.random() - .5).slice(0, 1 + Math.floor(Math.random() * 3));
    carrito = elegidos.map(p => ({ id: p.id, op: Math.floor(Math.random() * p.opciones.length), cant: Math.random() < .25 ? 2 : 1, mensaje: p.mensaje && Math.random() < .6 ? azar(["¡Feliz cumpleaños!", "Felicidades Sofi", "Te queremos mamá"]) : "", hoy: false }));
    guardarCarrito();
    const ent = T.entrega.delivery.activo && Math.random() < .5 ? "delivery" : "retiro", km = ent === "delivery" ? azar([3.2, 5.8, 8.4, 11.6]) : 0;
    Object.assign(co, { nombre: "Cliente de prueba", telefono: telBonito(tel), email: "", entrega: ent, zona: ent === "delivery" ? "Maipú" : "", comuna: ent === "delivery" ? "Maipú" : "", direccion: ent === "delivery" ? "Calle de prueba 123" : "", dirCalculada: ent === "delivery" ? "Calle de prueba 123|Maipú" : "", km, destino: null, cands: [], cotizar: false, referencia: "", pago: "transferencia", notas: "PEDIDO DE PRUEBA, no preparar", fecha: "", hora: "", mes: "" });
    const f = primeraFecha(); if (f) { co.fecha = f; co.hora = azar(horasDe(f)) || ""; }
    guardarCo(); pintarBandaPrueba();
    aviso("Pedido de prueba armado. Revisa y toca “Confirmar reserva”.");
    location.replace("#/checkout");
  }
  function pintarBandaPrueba() {
    let b = $("#banda-prueba"); const p = prueba();
    if (!p) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("div"); b.id = "banda-prueba"; b.className = "banda-prueba"; $("#cabecera").after(b); }
    b.innerHTML = `<div class="contenedor"><span><b>Simulación</b> · los WhatsApp “a la pastelería” van al ${esc(telBonito(p.negocio))}</span><span><a href="#/simular/${esc(p.negocio)}">Otro pedido</a><a href="#/admin">Panel</a><a href="#/salir-prueba">Salir</a></span></div>`;
  }

  /* ------------------------------------------------------------------
     Navegación por direcciones (#/catalogo, #/producto/...)
     ------------------------------------------------------------------ */
  function ruta(mantenerPosicion) {
    clearInterval(reloj);
    const y = scrollY;
    // anclas internas (#como-reservar) no cambian de página
    const h = location.hash;
    const partes = h.replace(/^#\/?/, "").split("/").filter(Boolean);
    const [r, a, x] = partes;
    let html, titulo = N.nombre, menu = "inicio";
    switch (r) {
      case undefined: html = paginaInicio(); break;
      case "catalogo": html = paginaCatalogo(a); menu = "catalogo"; titulo = (a && cat(a) ? cat(a).nombre : "Catálogo") + " · " + N.nombre; break;
      case "producto": html = paginaProducto(a, x === "hoy"); menu = "catalogo"; titulo = (prod(a) ? prod(a).nombre : "Producto") + " · " + N.nombre; break;
      case "eventos": html = paginaEventos(); menu = "eventos"; titulo = (EV.titulo || "Eventos") + " · " + N.nombre; break;
      case "nosotros": html = paginaNosotros(); menu = "nosotros"; titulo = "Nosotros · " + N.nombre; break;
      case "ubicacion": html = paginaUbicacion(); menu = "ubicacion"; titulo = "Ubicación · " + N.nombre; break;
      case "checkout": html = paginaCheckout(); menu = ""; titulo = "Finalizar reserva · " + N.nombre; break;
      case "gracias": html = paginaGracias(a); menu = ""; titulo = "Reserva lista · " + N.nombre; break;
      case "hoy": html = paginaCatalogo("__hoy"); menu = "hoy"; titulo = DH.titulo + " · " + N.nombre; break;
      case "admin": html = paginaAdmin(a); menu = ""; titulo = "Panel · " + N.nombre; break;
      case "simular": simular(a); return;
      case "salir-prueba": localStorage.removeItem("dm-prueba"); pintarBandaPrueba(); location.replace("#/"); return;
      default: html = paginaNoEncontrada(); menu = "";
    }
    if (!$("#capa-carrito").hidden && !mantenerPosicion) cerrarCarrito();
    $("#contenido").innerHTML = html;
    document.title = titulo;
    $$("#menu a").forEach(x => x.dataset.ruta === menu ? x.setAttribute("aria-current", "page") : x.removeAttribute("aria-current"));
    if (r === "producto" && prod(a)) activarProducto();
    if (r === "checkout") activarCheckout();
    if (r === "eventos") activarEventos();
    if (r === "gracias") activarGracias();
    if (r === "admin") activarAdmin();
    document.body.dataset.ruta = r || "inicio";
    pintarBarraMovil();
    window.scrollTo(0, mantenerPosicion === true ? y : 0);
  }
  window.addEventListener("hashchange", e => {
    // si el hash es un ancla de la portada, solo desplazarse
    const h = location.hash;
    if (h && !h.startsWith("#/") && document.getElementById(h.slice(1))) return;
    ruta();
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-ancla]"); if (!a) return;
    e.preventDefault(); const t = document.getElementById(a.getAttribute("href").slice(1)); if (t) t.scrollIntoView({ behavior: "smooth" });
  });

  /* ------------------------------------------------------------------
     Arranque
     ------------------------------------------------------------------ */
  aplicarTema();
  pintarContador();
  cargarHoy();
  pintarBandaPrueba();
  if (location.hash && !location.hash.startsWith("#/")) history.replaceState(null, "", "#/");
  ruta();
})();
