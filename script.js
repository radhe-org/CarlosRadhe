    /* ================= CONFIGURACIÓN CENTRAL ================= */
const CONFIG_PREDETERMINADA = {
  sitio: {
    nombre: "Un Sapito",
    idioma: "es-UY",
    moneda: "UYU",
    simboloMoneda: "$"
  },
  catalogo: {
    urlCsv: "https://docs.google.com/spreadsheets/d/e/2PACX-1vRBtIdnKvnB9563Hyu2bg-VeAdrlIB8gd47yoJRXNLoISEhfzEaCQ_zu9ixfDdOBIZLCtai6oo3dU9g/pub?output=csv"
  },
  comercio: {
    minimoMayorista: 12,
    descuentoMayorista: 0.20,
    descuentoTransferencia: 0.05
  },
  contacto: {
    whatsapp: "59899518768",
    emailArrepentimiento: "unsapito.uy@gmail.com"
  }
};
let CONFIG = Object.freeze({
  MINIMO_MAYORISTA:CONFIG_PREDETERMINADA.comercio.minimoMayorista,
  DESCUENTO_MAYORISTA: CONFIG_PREDETERMINADA.comercio.descuentoMayorista,
  DESCUENTO_TRANSFERENCIA: CONFIG_PREDETERMINADA.comercio.descuentoTransferencia, 
  WHATSAPP: CONFIG_PREDETERMINADA.contacto.whatsapp,
  IDIOMA: CONFIG_PREDETERMINADA.sitio.idioma,
  SIMBOLO_MONEDA: CONFIG_PREDETERMINADA.sitio.simboloMoneda,
  NOMBRE_SITIO: CONFIG_PREDETERMINADA.sitio.nombre,
  MONEDA: CONFIG_PREDETERMINADA.sitio.moneda
});
let URL_CATALOGO = CONFIG_PREDETERMINADA.catalogo.urlCsv;
const ARREPENTIMIENTO = {
  EMAIL: CONFIG_PREDETERMINADA.contacto.emailArrepentimiento,
  WEB3FORMS_KEY: ""
};

function aplicarConfiguracion(datos) {
  if (!datos || typeof datos !== "object" || Array.isArray(datos)) {
    throw new Error("config.json debe contener un objeto JSON.");
  }

  const { sitio, catalogo, comercio, contacto } = datos;
  if (!sitio || !catalogo || !comercio || !contacto) {
    throw new Error("config.json debe incluir sitio, catalogo, comercio y contacto.");
  }

  const minimo = comercio.minimoMayorista;
  const descuentoMayorista = comercio.descuentoMayorista;
  const descuentoTransferencia = comercio.descuentoTransferencia;
  if (!Number.isInteger(minimo) || minimo < 1) {
    throw new Error("comercio.minimoMayorista debe ser un entero positivo.");
  }
  for (const [nombre, valor] of [
    ["descuentoMayorista", descuentoMayorista],
    ["descuentoTransferencia", descuentoTransferencia]
  ]) {
    if (typeof valor !== "number" || !Number.isFinite(valor) || valor < 0 || valor > 1) {
      throw new Error(`comercio.${nombre} debe ser un número entre 0 y 1.`);
    }
  }
  if (typeof contacto.whatsapp !== "string" || !/^\d{8,15}$/.test(contacto.whatsapp)) {
    throw new Error("contacto.whatsapp debe contener entre 8 y 15 dígitos, sin espacios ni símbolos.");
  }
  if (
    typeof contacto.emailArrepentimiento !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contacto.emailArrepentimiento)
  ) {
    throw new Error("contacto.emailArrepentimiento debe ser un correo válido.");
  }
  if (
    typeof sitio.nombre !== "string" || !sitio.nombre.trim() ||
    typeof sitio.idioma !== "string" ||
    typeof sitio.moneda !== "string" || !/^[A-Z]{3}$/.test(sitio.moneda) ||
    typeof sitio.simboloMoneda !== "string" || !sitio.simboloMoneda
  ) {
    throw new Error("sitio debe incluir nombre, idioma, código de moneda y símbolo de moneda válidos.");
  }
  if (typeof catalogo.urlCsv !== "string" || !catalogo.urlCsv.trim()) {
    throw new Error("catalogo.urlCsv debe ser una URL válida.");
  }
  let urlCatalogo;
  try {
    urlCatalogo = new URL(catalogo.urlCsv);
  } catch (error) {
    throw new Error("catalogo.urlCsv debe ser una URL válida.");
  }
  if (urlCatalogo.protocol !== "https:") {
    throw new Error("catalogo.urlCsv debe usar HTTPS.");
  }
  try {
    new Intl.NumberFormat(sitio.idioma);
  } catch (error) {
    throw new Error("sitio.idioma no es una configuración regional válida.");
  }

  CONFIG = Object.freeze({
    MINIMO_MAYORISTA: minimo,
    DESCUENTO_MAYORISTA: descuentoMayorista,
    DESCUENTO_TRANSFERENCIA: descuentoTransferencia,
    WHATSAPP: contacto.whatsapp,
    IDIOMA: sitio.idioma,
    SIMBOLO_MONEDA: sitio.simboloMoneda,
    NOMBRE_SITIO: sitio.nombre.trim(),
    MONEDA: sitio.moneda
  });
  URL_CATALOGO = urlCatalogo.href;
  ARREPENTIMIENTO.EMAIL = contacto.emailArrepentimiento;
  document.title = `${CONFIG.NOMBRE_SITIO} | Termos, Mates, Botellas y Calderas en Uruguay`;
  const brandTitle = document.querySelector(".brand-title");
  if (brandTitle) brandTitle.textContent = CONFIG.NOMBRE_SITIO;
  const whatsappDisplay = CONFIG.WHATSAPP.startsWith("598")
    ? `0${CONFIG.WHATSAPP.slice(3)}`
    : CONFIG.WHATSAPP;
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach(link => {
    link.href = `https://wa.me/${CONFIG.WHATSAPP}`;
    if (!link.hasAttribute("aria-label")) link.textContent = whatsappDisplay;
  });
}

async function cargarConfiguracion() {
  let respuesta;
  try {
    respuesta = await fetch("./config.json", { cache: "no-store" });
  } catch (error) {
    if (window.location.protocol === "file:") {
      console.warn(
        "No se pudo leer config.json desde file://. Se usan valores predeterminados; " +
        "abrí el sitio mediante un servidor local para probar cambios de configuración.",
        error
      );
      return;
    }
    throw error;
  }
  if (!respuesta.ok) {
    throw new Error(`No se pudo cargar config.json: HTTP ${respuesta.status}.`);
  }
  aplicarConfiguracion(await respuesta.json());
}

    const SURTIDO = {
      nombre: "Surtido",
      bg: "conic-gradient(#1E293B 0deg 90deg, #9ed949 90deg 180deg, #e0660c 180deg 270deg, #2563EB 270deg 360deg)"
    };
      // Mapa de colores conocidos  estandar para referenciar en el catálogo y mostrar el color correcto en la web
 const PALETA_COLORES = {
  // Base y neutros
  "negro": "#1E293B",
  "negro mate": "#0F172A",
  "carbón": "#1F2937",
  "grafito": "#334155",
  "gris": "#64748B",
  "gris claro": "#CBD5E1",
  "gris oscuro": "#374151",
  "plata": "#C0C0C0",
  "acero": "#94A3B8",
  "acero inoxidable": "#94A3B8",
  "blanco": "#F8FAFC",
  "blanco hueso": "#F3EFE6",
  "crema": "#F5EEDC",
  "marfil": "#FFFFF0",
  "beige": "#D8C3A5",
  "arena": "#E6D5B8",
  "cemento": "#9CA3AF",
  // Verdes
  "verde": "#305120",
  "verde oscuro": "#14532D",
  "verde militar": "#4B5320",
  "verde oliva": "#6B8E23",
  "verde musgo": "#4A5D23",
  "verde bosque": "#166534",
  "verde esmeralda": "#059669",
  "verde lima": "#9ed949",
  "verde claro": "#9ed949",
  "verde menta": "#6EE7B7",
  "verde agua": "#5EEAD4",
  "verde pastel": "#BBF7D0",
  "verde botella": "#064E3B",
  "pistacho": "#A3E635",
  // Azules y turquesas
  "azul": "#1D4ED8",
  "azul marino": "#1E3A8A",
  "azul noche": "#0F172A",
  "azul oscuro": "#172554",
  "azul rey": "#2563EB",
  "azul eléctrico": "#0284C7",
  "azul claro": "#60A5FA",
  "azul pastel": "#BFDBFE",
  "azul petróleo": "#0F4C5C",
  "celeste": "#38BDF8",
  "cielo": "#7DD3FC",
  "turquesa": "#06B6D4",
  "cian": "#06B6D4",
  "aguamarina": "#2DD4BF",
  "teal": "#0D9488",
  // Rojos, rosas y lilas
  "rojo": "#EF4444",
  "rojo oscuro": "#991B1B",
  "rojo pasión": "#DC2626",
  "bordo": "#7F1D1D",
  "Bordeaux": "#7F1D1D",
  "borgoña": "#881337",
  "vino": "#581C87",
  "coral": "#F87171",
  "salmón": "#FB7185",
  "durazno": "#FDBA74",
  "rosa": "#F472B6",
  "rosado": "#F472B6",
  "rosa claro": "#FBCFE8",
  "rosa pastel": "#F9A8D4",
  "rosa viejo": "#D8A7B1",
  "fucsia": "#EC4899",
  "magenta": "#DB2777",
  "lila": "#C084FC",
  "lavanda": "#DDD6FE",
  "morado": "#8B5CF6",
  "violeta": "#7C3AED",
  "púrpura": "#6D28D9",
  // Naranjas, amarillos y marrones
  "naranja": "#e0660c",
  "naranja oscuro": "#C2410C",
  "mandarina": "#FB923C",
  "ámbar": "#D97706",
  "amarillo": "#FBBF24",
  "amarillo claro": "#FEF08A",
  "amarillo pastel": "#FDE68A",
  "mostaza": "#CA8A04",
  "dorado": "#EAB308",
  "oro": "#D4AF37",
  "cobre": "#B45309",
  "bronce": "#92400E",
  "marrón": "#78350F",
  "café": "#451A03",
  "chocolate": "#3E2723",
  "canela": "#A16207",
  "tostado": "#9A3412",
  "cuero": "#854D0E",
  // Especiales
  "decorado": "#F472B6",
  "estampado": "#8B5CF6",
  "metalizado": "#D4AF37",
  "brillante": "#FACC15",
  "dorado": "#FBBF24",
  "surtido": SURTIDO.bg
};
  // Quita los caracteres que permiten inyectar HTML o romper atributos
  function limpiarTexto(valor) {
    return String(valor ?? "").replace(/[<>"'`]/g, "").trim();
  }
  // Solo acepta fotos locales dentro de img/ (nada de enlaces externos)
  function limpiarFoto(valor) {
    const ruta = String(valor ?? "").trim();
    const valida = /^img\/[\w\-./ ]+\.(webp|png|jpe?g)$/i.test(ruta) && !ruta.includes("..");
    return valida ? ruta : "";
  }
function renderCategoryFilters() {
    const filters = $("#filters");
    if (!filters) return;
    // Obtener categorías únicas desde los productos activos
    const categorias = [
        ...new Set(
            PRODUCTOS
                .map(p => String(p.cat || "").trim())
                .filter(Boolean)
        )
    ];
    // Si la categoría seleccionada ya no existe, volver a Todos
    if (
        state.filter !== "Todos" &&
        !categorias.includes(state.filter)
    ) {
        state.filter = "Todos";
    }
    // Crear botones
    const fragment = document.createDocumentFragment();
    const opciones = ["Todos", ...categorias];
    opciones.forEach(categoria => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-btn";
        button.dataset.cat = categoria;
        button.textContent = categoria;
        if (state.filter === categoria) {
            button.classList.add("active");
        }
        fragment.appendChild(button);
    });
    filters.replaceChildren(fragment);
}
  function parseColoresCSV(rawColores) {
    if (!rawColores || !rawColores.trim()) return [];
    return rawColores
        .split(",")
        .map(c => limpiarTexto(c))
        .filter(Boolean)
        .map(nombre => {
            const key = nombre.toLowerCase();

            if (key === "surtido") {
                return {
                    nombre: "Surtido",
                    bg: SURTIDO.bg
                };
            }

            return {
                nombre,
                bg: PALETA_COLORES[key] || "#64748B"
            };
        });
}
  function isActivo(val) {
      const norm = String(val || "").trim().toUpperCase();
      return norm === "VERDADERO" || norm === "TRUE" || norm === "SI" || norm === "1";
  }
    function adaptarProductos(filas) {

        return filas
            .filter(fila => fila && isActivo(fila.activo))
            .map(fila => {

                const sku = limpiarTexto(fila.sku);
                const nombre = limpiarTexto(fila.nombre);

                // No cargar productos sin identificador o nombre
                if (!sku || !nombre) {
                    console.warn("Producto omitido: falta SKU o nombre.", fila);
                    return null;
                }

                return {
                    id: sku,
                    sku: sku,

                    cat: limpiarTexto(fila.categoria),
                    nombre: nombre,
                    spec: limpiarTexto(fila.spec),
                    desc: limpiarTexto(fila.descripcion),
                    img: limpiarFoto(fila.foto),

                    colores: parseColoresCSV(fila.colores),

                    precio: Number(String(fila.precio || "0").replace(",", ".")),

                    descuento: Number(String(fila.descuento || "0").replace(",", ".")) || 0
                };

            })
            .filter(producto => producto !== null);
    }
function calcularPrecioProducto(producto) {
    // Precio original del producto
    const precioOriginal = Number(producto.precio) || 0;
    // Porcentaje de descuento individual
    const descuento = Number(producto.descuento) || 0;
    // Evitamos descuentos negativos o superiores al 100%
    const descuentoValido = Math.min(100, Math.max(0, descuento));
    // Calculamos el precio final con descuento
    const precioFinal = precioOriginal * (1 - descuentoValido / 100);
    return {
        precioOriginal,
        descuento: descuentoValido,
        precioFinal: Math.round(precioFinal)
    };
}
   // funcion para parsear csv a texto desde una url de google sheet 
function parseCSV(csvText) {
    const rows = [];
    let row = [];
    let field = "";
    let inQuotes = false;
    for (let i = 0; i < csvText.length; i++) {
        const char = csvText[i];
        const nextChar = csvText[i + 1];
        // 1. Procesar comillas
        if (char === '"') {
          // Comilla doble escapada: ""
            if (inQuotes && nextChar === '"') {
                field += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        }
        // 2. Separador de columnas
        else if (char === "," && !inQuotes) {
            row.push(field);
            field = "";
        }
        // 3. Separador de filas
        else if ((char === "\n" || char === "\r") && !inQuotes) {
            row.push(field);
            rows.push(row);
            row = [];
            field = "";
            // Evitar procesar dos veces CRLF
            if (char === "\r" && nextChar === "\n") {
                i++;
            }
        }
        // 4. Cualquier otro carácter
        else {
            field += char;
        }
    }
    // Comprobar si quedaron comillas sin cerrar
    if (inQuotes) {
        throw new Error("El CSV contiene comillas sin cerrar");
    }
    // Guardar el último campo y la última fila
    if (field !== "" || row.length > 0) {
        row.push(field);
        rows.push(row);
    }
    // Eliminar filas completamente vacías
    const validRows = rows.filter(r =>
        r.some(value => value.trim() !== "")
    );
    if (validRows.length < 2) {
        throw new Error("El CSV no contiene productos");
    }
    // Primera fila: nombres de las columnas
    const headers = validRows.shift().map((header, index) => {
        let value = header.trim();
        // Eliminar BOM de la primera columna
        if (index === 0) {
            value = value.replace(/^\uFEFF/, "");
        }
        return value;
    });
    // Comprobar encabezados
    if (headers.some(header => header === "")) {
        throw new Error("Hay encabezados vacíos en el CSV");
    }
    if (new Set(headers).size !== headers.length) {
        throw new Error("Hay encabezados duplicados en el CSV");
    }
    // Convertir las filas en objetos
    return validRows.map(row => {
        const product = {};
        headers.forEach((header, index) => {
            product[header] = (row[index] ?? "").trim();
        });
        return product;
    });
}
async function cargarCSV(url) {
    try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20000); // 20 s máx.
        const respuesta = await fetch(url, { signal: controller.signal })
            .finally(() => clearTimeout(timer));

        if (!respuesta.ok) {
            throw new Error(
                `Error HTTP: ${respuesta.status}`
            );
        }
        const contenidoCSV = await respuesta.text();
        const productos = parseCSV(contenidoCSV);
        return productos;
    } catch (error) {
        console.error("Error al cargar el catálogo:", error);
        throw error;  
    }
}
    /* ================= CATÁLOGO (se carga desde Google Sheets) ================= */
    let PRODUCTOS = [];
    const CATALOGO_LOTE = 8;   // cuántos productos se muestran por tanda
    const state = {
      filter: "Todos",
      cart: {},
      selectedColor: {},
      payment: "transferencia",
      catalogo: "cargando",
      visibles: CATALOGO_LOTE   // cuántos productos están cargados en pantalla
    };
    const $ = (sel) => document.querySelector(sel);
    const fmt = (n) => CONFIG.SIMBOLO_MONEDA + Math.round(n).toLocaleString(CONFIG.IDIOMA);
    function getActiveColor(p) {
      if (!p.colores || p.colores.length === 0) return null;
      if (!state.selectedColor[p.id]) {
        state.selectedColor[p.id] = p.colores[0].nombre;
      }
      return state.selectedColor[p.id];
    }
    function cartKey(prodId, colorName) {
      return colorName ? `${prodId}::${colorName}` : `${prodId}`;
    }
    function getProductVariantSummary(p) {
      if (!p.colores || p.colores.length === 0) return [];
      const list = [];
      for (const c of p.colores) {
        const q = state.cart[cartKey(p.id, c.nombre)] || 0;
        if (q > 0) list.push(`${q} ${c.nombre}`);
      }
      return list;
    }
   function initHeroText() {
        const wholesaleDiscount = Math.round(CONFIG.DESCUENTO_MAYORISTA * 100);
        const transferDiscount = Math.round(CONFIG.DESCUENTO_TRANSFERENCIA * 100);

        const heroWholesale = $("#heroWholesale");
        const heroWholesaleDesc = $("#heroWholesaleDesc");
        const heroTransfer = $("#heroTransfer");
        if (heroWholesale) {
            heroWholesale.textContent = `${wholesaleDiscount}% OFF`;
        }
        if (heroWholesaleDesc) {
            heroWholesaleDesc.textContent =
                `Llevando ${CONFIG.MINIMO_MAYORISTA} o más unidades surtidas.`;
        }
        if (heroTransfer) {
            heroTransfer.textContent = `+${transferDiscount}% OFF EXTRA`;
        }
    }
        function catalogMessageHTML() {
      if (state.catalogo === "cargando") {
        return `<div class="catalog-message" role="status"><p>Cargando catálogo…</p></div>`;
      }
      const texto = "Hola Un Sapito! No pude ver el catálogo en la web. ¿Me ayudás con mi pedido?";
      const wa = `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(texto)}`;
      return `
        <div class="catalog-message catalog-message--error" role="alert">
          <h3>Catálogo no disponible por el momento</h3>
          <p>No pudimos cargar los productos. Probá de nuevo en unos minutos o escribinos por WhatsApp y te ayudamos con tu pedido.</p>
          <div class="catalog-message-actions">
            <button type="button" class="btn-secondary" id="btnRetryCatalog">Reintentar</button>
            <a class="btn-primary-wa" href="${wa}" target="_blank" rel="noopener noreferrer">Escribir por WhatsApp</a>
          </div>
        </div>
      `;
    }
    function renderCatalog(desde = 0) {
      const grid = $("#catalogGrid");
      // Mientras carga o si falló, se muestra un mensaje (nunca productos de prueba)
      $("#filters").style.display = state.catalogo === "listo" ? "" : "none";
      if (state.catalogo !== "listo") {   
        grid.innerHTML = catalogMessageHTML();
        actualizarSentinelCatalogo(0);
        return;
      }
      const items = state.filter === "Todos"
        ? PRODUCTOS
        : PRODUCTOS.filter(p => p.cat === state.filter);
      const lote = items.slice(desde, state.visibles);
      const html = lote.map(p => {
        const precios = calcularPrecioProducto(p);
        const precioOriginal = precios.precioOriginal;
        const descuento = precios.descuento;
        const precioFinal = precios.precioFinal;
        const wholesaleUnit = precioFinal * (1 - CONFIG.DESCUENTO_MAYORISTA);
        const activeColor = getActiveColor(p);
        const colorObj = activeColor ? p.colores.find(c => c.nombre === activeColor) : null;
        const currentQty = state.cart[cartKey(p.id, activeColor)] || 0;
        const variantSummary = getProductVariantSummary(p);
        const media = `
          <img
              src="${p.img || 'img/logo_un_sapito.webp'}"
              alt="${p.nombre} ${p.spec} de la categoría ${p.cat} en Un Sapito Uruguay"
              loading="lazy"
              onerror="this.onerror=null; this.src='img/logo_un_sapito.webp'; this.classList.add('logo-fallback');"
              decoding="async"
              />
      `;
        const colorBlock = (p.colores && p.colores.length > 0)
          ? `
            <div class="color-block">
              <div class="color-label">Color: <strong>${activeColor}</strong></div>
              <div class="color-swatches">
                ${p.colores.map(c => {
                  const cQty = state.cart[cartKey(p.id, c.nombre)] || 0;
                  const isActive = c.nombre === activeColor ? "active" : "";
                  return `
                    <button
                      type="button"
                      class="swatch-btn ${isActive}"
                      style="background:${c.bg};"
                      title="${c.nombre}"
                      aria-label="Color ${c.nombre}"
                      data-select-color="${p.id}"
                      data-color="${c.nombre}"
                    >
                      ${cQty > 0 ? `<span class="swatch-badge">${cQty}</span>` : ""}
                    </button>
                  `;
                }).join("")}
              </div>
              ${variantSummary.length > 0 ? `<div class="in-cart-hint">En tu pedido: ${variantSummary.join(" · ")}</div>` : ""}
            </div>
          `
          : "";
        return `
          <article class="product-card reveal visible" aria-label="${p.nombre}">
            <div class="product-media" data-detail="${p.id}">
              ${media}
              <span class="tag-spec">${p.spec}</span>
              ${descuento > 0 ? 
              `<span class="tag-offer">OFERTA ${descuento}%</span>` : ""}  
            </div>
            <div class="product-body">
              <div class="product-cat">${p.cat}</div>
              <h3 class="product-name" data-detail="${p.id}">${p.nombre}</h3>
              <div class="price-box">
                    ${descuento > 0
                        ? `<div class="price-original">${fmt(precioOriginal)}</div>`
                        : ""}
                    <div class="price-main">${fmt(precioFinal)}</div>
                    <div class="price-wholesale">
                        Mayorista (${CONFIG.MINIMO_MAYORISTA}+): ${fmt(wholesaleUnit)}
                    </div>
                </div>
              ${colorBlock}
              <div class="qty-row">
                <button class="btn-detail" data-detail="${p.id}">Ver ficha</button>
                <div class="qty-ctrl">
                  <button class="qty-btn" data-sub="${p.id}" aria-label="Quitar uno">-</button>
                  <span class="qty-val">${currentQty}</span>
                  <button class="qty-btn" data-add="${p.id}" aria-label="Sumar uno">+</button>
                </div>
              </div>
            </div>
          </article>
        `;
          }).join("");

      if (desde === 0) {
        grid.innerHTML = html;
      } else {
        grid.insertAdjacentHTML("beforeend", html);   // agrega solo las nuevas
      }

      actualizarSentinelCatalogo(items.length);
    }
      /* ================= CARGA PROGRESIVA DEL CATÁLOGO (lazy loading) ================= */
  function productosDelFiltro() {
    return state.filter === "Todos"
      ? PRODUCTOS
      : PRODUCTOS.filter(p => p.cat === state.filter);
  }
  function cargarMasProductos() {
    if (state.catalogo !== "listo") return;
    const total = productosDelFiltro().length;
    if (state.visibles >= total) return;
    const desde = state.visibles;
    state.visibles += CATALOGO_LOTE;
    renderCatalog(desde);
  }
  // Se activa cuando el usuario se acerca al final de la lista (400 px antes)
  const catalogoObserver = ("IntersectionObserver" in window)
    ? new IntersectionObserver((entries) => {
        if (entries.some(entry => entry.isIntersecting)) cargarMasProductos();
      }, { rootMargin: "400px 0px" })
    : null;
  function actualizarSentinelCatalogo(total) {
    const more = $("#catalogMore");
    if (!more) return;
    const quedan = state.catalogo === "listo" && state.visibles < total;
    more.hidden = !quedan;
    if (catalogoObserver) {
      catalogoObserver.unobserve(more);
      if (quedan) catalogoObserver.observe(more);   // vuelve a medir tras cada tanda
    }
  }
  function calcTotals() {
      let units = 0;
      let subtotal = 0;
      const lines = [];

      for (const p of PRODUCTOS) {
          const precios = calcularPrecioProducto(p);
          const precioFinal = precios.precioFinal;

          if (p.colores && p.colores.length > 0) {
              for (const c of p.colores) {
                  const qty = state.cart[cartKey(p.id, c.nombre)] || 0;

                  if (qty > 0) {
                      const lineTotal = qty * precioFinal;

                      units += qty;
                      subtotal += lineTotal;

                      lines.push({
                          ...p,
                          color: c.nombre,
                          qty,
                          precioUnitario: precioFinal,
                          lineTotal
                      });
                  }
              }
          } else {
              const qty = state.cart[cartKey(p.id, null)] || 0;

              if (qty > 0) {
                  const lineTotal = qty * precioFinal;

                  units += qty;
                  subtotal += lineTotal;

                  lines.push({
                      ...p,
                      color: null,
                      qty,
                      precioUnitario: precioFinal,
                      lineTotal
                  });
              }
          }
      }
      const isWholesale = units >= CONFIG.MINIMO_MAYORISTA;
      const wholesaleDisc = isWholesale
          ? subtotal * CONFIG.DESCUENTO_MAYORISTA
          : 0;
      const afterWholesale = subtotal - wholesaleDisc;
      const transferDisc = state.payment === "transferencia"
          ? afterWholesale * CONFIG.DESCUENTO_TRANSFERENCIA
          : 0;
      const total = afterWholesale - transferDisc;
      return {
          units,
          lines,
          subtotal,
          isWholesale,
          wholesaleDisc,
          transferDisc,
          total
      };
  }
    function updateCartBar() {
      const t = calcTotals();
      $("#barCount").textContent = `${t.units} ${t.units === 1 ? "unidad" : "unidades"}`;
      $("#barTotal").textContent = fmt(t.total);
      $("#btnOpenSummary").disabled = t.units === 0;
      if (t.units === 0) {
        $("#barProgress").textContent = `Sumá ${CONFIG.MINIMO_MAYORISTA} unidades surtidas para activar ${Math.round(CONFIG.DESCUENTO_MAYORISTA * 100)}% OFF mayorista`;
      } else if (!t.isWholesale) {
        const faltan = CONFIG.MINIMO_MAYORISTA - t.units;
        $("#barProgress").textContent = `Te faltan ${faltan} ${faltan === 1 ? "unidad" : "unidades"} para activar el ${Math.round(CONFIG.DESCUENTO_MAYORISTA * 100)}% OFF mayorista`;
      } else {
        $("#barProgress").textContent = "¡Descuento mayorista activado! Podés sumar 5% OFF extra por transferencia.";
      }
    }
    const MODAL_FOCUSABLE_SELECTOR =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let modalOpener = null;
    let previousModalBodyOverflow = "";

    function getFocusableElements(container) {
      return Array.from(container.querySelectorAll(MODAL_FOCUSABLE_SELECTOR))
        .filter(element => !element.hidden && element.getClientRects().length > 0);
    }
    function openModal(id) {
      const modal = $(id);
      if (!modal) return;
      modalOpener = document.activeElement;
      previousModalBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      modal.querySelector("[data-close]")?.focus();
    }
      $("#btnOpenWithdrawal").addEventListener("click", () => {
        openModal("#modalWithdrawal");
      });
    function closeAllModals() {
      document.querySelectorAll(".modal-backdrop.open").forEach(modal => {
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
      });
      document.body.style.overflow = previousModalBodyOverflow;

      if (modalOpener?.isConnected) {
        modalOpener.focus();
      }
      modalOpener = null;
    }
    document.addEventListener("keydown", event => {
      const modal = document.querySelector(".modal-backdrop.open");
      if (!modal) return;

      if (event.key === "Escape") {
        event.preventDefault();
        closeAllModals();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = getFocusableElements(modal);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    });
    function openProductModal(prodId) {
      const p = PRODUCTOS.find(x => String(x.id) === String(prodId));
      if (!p) return;
    const precios = calcularPrecioProducto(p);
    const precioOriginal = precios.precioOriginal;
    const descuento = precios.descuento;
    const precioFinal = precios.precioFinal;
    const wholesaleUnit = precioFinal * (1 - CONFIG.DESCUENTO_MAYORISTA);   
      const activeColor = getActiveColor(p);
      const modalColorBlock = (p.colores && p.colores.length > 0)
        ? `
          <div class="color-block" style="margin-bottom:14px;">
            <div class="color-label">Elegí el color: <strong id="mpColorLabel">${activeColor}</strong></div>
            <div class="color-swatches" id="mpSwatches">
              ${p.colores.map(c => {
                const cQty = state.cart[cartKey(p.id, c.nombre)] || 0;
                const isActive = c.nombre === activeColor ? "active" : "";
                return `
                  <button
                    type="button"
                    class="swatch-btn ${isActive}"
                    style="background:${c.bg};"
                    title="${c.nombre}"
                    data-modal-color="${c.nombre}"
                  >
                    ${cQty > 0 ? `<span class="swatch-badge">${cQty}</span>` : ""}
                  </button>
                `;
              }).join("")}
            </div>
          </div>
        `
        : "";
      $("#mpTitle").textContent = p.nombre;
      $("#mpBody").innerHTML = `
        <p style="font-size:0.85rem; color:var(--text-muted); margin-bottom:10px;">
          <strong>Categoría:</strong> ${p.cat} · <strong>Detalle:</strong> ${p.spec}
        </p>
        <p style="margin-bottom:14px; font-size:0.94rem;">${p.desc}</p>
        ${modalColorBlock}
        <div class="totals-box">
          <div class="totals-row">
              <span>Precio original:</span>
              <strong>${fmt(precioOriginal)}</strong>
          </div>
          ${descuento > 0
              ? `<div class="totals-row discount">
                  <span>Descuento individual (${descuento}%):</span>
                  <strong>-${fmt(precioOriginal - precioFinal)}</strong>
              </div>`
              : ""}
          <div class="totals-row">
              <span>Precio por unidad:</span>
              <strong>${fmt(precioFinal)}</strong>
          </div>
          <div class="totals-row discount">
              <span>Precio mayorista (${CONFIG.MINIMO_MAYORISTA}+ surtidos):</span>
              <strong>${fmt(wholesaleUnit)}</strong>
          </div>
      </div>
        
        <button class="btn-primary-wa full-width" id="btnAddFromModal">
          ${activeColor ? `Sumar 1 unidad (${activeColor})` : "Sumar 1 unidad al pedido"}
        </button>
      `;
      const mpSwatches = $("#mpSwatches");
      if (mpSwatches) {
        mpSwatches.onclick = (e) => {
          const btn = e.target.closest("[data-modal-color]");
          if (!btn) return;
          const chosen = btn.dataset.modalColor;
          state.selectedColor[p.id] = chosen;
          mpSwatches.querySelectorAll(".swatch-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
          $("#mpColorLabel").textContent = chosen;
          $("#btnAddFromModal").textContent = `Sumar 1 unidad (${chosen})`;
          renderCatalog();
        };
      }
      $("#btnAddFromModal").onclick = () => {
        const chosenColor = getActiveColor(p);
        const key = cartKey(p.id, chosenColor);
        state.cart[key] = (state.cart[key] || 0) + 1;
        renderCatalog();
        updateCartBar();
        closeAllModals();
      };
      openModal("#modalProduct");
    }
    function renderSummaryModal() {
      const t = calcTotals();
      $("#summaryList").innerHTML = t.lines.map(l => `
        <li>
          <span>
            ${l.qty}x ${l.nombre}
            ${l.color ? `<span class="summary-color-tag">${l.color}</span>` : ""}
          </span>
          <strong>${fmt(l.lineTotal)}</strong>
        </li>
      `).join("");
      let rows = `<div class="totals-row"><span>Subtotal (${t.units} u.):</span><span>${fmt(t.subtotal)}</span></div>`;
      if (t.isWholesale) {
        rows += `<div class="totals-row discount"><span>Descuento mayorista (${Math.round(CONFIG.DESCUENTO_MAYORISTA * 100)}%):</span><span>-${fmt(t.wholesaleDisc)}</span></div>`;
      }
      if (t.transferDisc > 0) {
        rows += `<div class="totals-row discount"><span>Extra transferencia (${Math.round(CONFIG.DESCUENTO_TRANSFERENCIA * 100)}%):</span><span>-${fmt(t.transferDisc)}</span></div>`;
      }
      rows += `<div class="totals-row final"><span>Total a pagar:</span><span>${fmt(t.total)}</span></div>`;
      $("#totalsBox").innerHTML = rows;
    }
    function buildOrderMessage() {
      const t = calcTotals();
      if (t.units === 0) return "";
      const payLabels = {
        transferencia: "Transferencia bancaria (-5% EXTRA)",
        mercadopago: "Mercado Pago / Tarjeta",
        efectivo: "Efectivo al retirar"
      };
      const closingByPay = {
        transferencia: "¿Me confirmás stock de estos modelos y colores y me pasás los datos de cuenta para transferir?",
        mercadopago: "¿Me confirmás stock de estos modelos y colores y me pasás el link de Mercado Pago?",
        efectivo: "¿Me confirmás stock y en qué horario puedo pasar a retirar y abonar en efectivo?"
      };
      const linesText = t.lines
        .map(l => {
          const precios = calcularPrecioProducto(l);
          const detalleColor = l.color ? ` - Color: ${l.color}` : "";
          return [
            `• ${l.qty}x ${l.nombre} | SKU: ${l.id}${detalleColor} (${l.spec})`,
            `  Precio unitario: ${fmt(precios.precioFinal)}`,
            `  Subtotal: ${fmt(l.lineTotal)}`
          ].join("\n");
        })
        .join("\n");
      return [
        "Hola Un Sapito! Armé este pedido en la web:",
        "",
        linesText,
        "",
        `Unidades totales: ${t.units}`,
          `Subtotal: ${fmt(t.subtotal)}`,
          ...(t.isWholesale
              ? [`Descuento mayorista (${Math.round(CONFIG.DESCUENTO_MAYORISTA * 100)}%): -${fmt(t.wholesaleDisc)}`]
              : []),
          ...(t.transferDisc > 0
              ? [`Descuento transferencia (${Math.round(CONFIG.DESCUENTO_TRANSFERENCIA * 100)}%): -${fmt(t.transferDisc)}`]
              : []),
          `Medio de pago elegido: ${payLabels[state.payment]}`,
          `TOTAL A PAGAR: ${fmt(t.total)}`,
        "",
        closingByPay[state.payment]
      ].join("\n");
    }
    function sendWhatsApp() {
      const msg = buildOrderMessage();
      if (!msg) return;
      const url = `https://wa.me/${CONFIG.WHATSAPP}?text=${encodeURIComponent(msg)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    }
    async function copyOrderMessage() {
      const msg = buildOrderMessage();
      if (!msg) return;
      const btn = $("#btnCopyOrder");
      try {
        await navigator.clipboard.writeText(msg);
        btn.textContent = "¡Mensaje copiado!";
        setTimeout(() => { btn.textContent = "Copiar mensaje de pedido"; }, 2000);
      } catch {
        alert(msg);
      }
    }
    /* ================= EVENTOS ================= */
    document.addEventListener("click", (e) => {
      if (e.target.closest("[data-select-color]")) {
        const btn = e.target.closest("[data-select-color]");
        const id = btn.dataset.selectColor;
        state.selectedColor[id] = btn.dataset.color;
        renderCatalog();
        updateCartBar();
        renderSummaryModal();
      } else if (e.target.matches("[data-add]")) {
        const id = e.target.dataset.add;
        const p = PRODUCTOS.find(x => String(x.id) ===String(id));
        const key = cartKey(id, getActiveColor(p));
        state.cart[key] = (state.cart[key] || 0) + 1;
        renderCatalog();
        updateCartBar();
      } else if (e.target.matches("[data-sub]")) {
        const id = e.target.dataset.sub;
        const p = PRODUCTOS.find(x => String(x.id) ===String(id));
        const key = cartKey(id, getActiveColor(p));
        if (state.cart[key] > 0) {
          state.cart[key]--;
          renderCatalog();
          updateCartBar();
        }
      } else if (e.target.closest("[data-detail]")) {
        const id = e.target.closest("[data-detail]").dataset.detail;
        openProductModal(id);
      } else if (e.target.closest("[data-open-conditions]") || e.target.id === "btnOpenConditions") {
        openModal("#modalConditions");
            } else if (e.target.id === "btnMoreProducts") {
        cargarMasProductos();
      } else if (e.target.id === "btnRetryCatalog") {
        iniciarCatalogo();
      } else if (e.target.id === "btnOpenSummary") {
        renderSummaryModal();
        openModal("#modalSummary");
      } else if (e.target.id === "btnSendWA") {
        sendWhatsApp();
      } else if (e.target.id === "btnCopyOrder") {
        copyOrderMessage();
      } else if (e.target.matches("[data-close]") || e.target.classList.contains("modal-backdrop")) {
        closeAllModals();
      }
    });
    $("#filters").addEventListener("click", (e) => {
      if (!e.target.matches(".filter-btn")) return;
      document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
      e.target.classList.add("active");
      state.filter = e.target.dataset.cat;
      state.filter = e.target.dataset.cat;
      state.visibles = CATALOGO_LOTE;
      renderCatalog();
    });
    $("#payOptions").addEventListener("click", (e) => {
      const opt = e.target.closest(".pay-option");
      if (!opt) return;
      document.querySelectorAll(".pay-option").forEach(o => o.classList.remove("selected"));
      opt.classList.add("selected");
      opt.querySelector("input").checked = true;
      state.payment = opt.dataset.pay;
      renderSummaryModal();
      updateCartBar();
    });
    /* ================= INTERSECTION OBSERVER ================= */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
        async function iniciarCatalogo() {
          state.catalogo = "cargando";
          renderCatalog();
          try {
              await cargarConfiguracion();
              const filas = await cargarCSV(URL_CATALOGO);
              const productosWeb = adaptarProductos(filas);
              if (productosWeb.length === 0) {
                  throw new Error("No hay productos activos en Google Sheets");
              }
              PRODUCTOS = productosWeb;
              state.catalogo = "listo";
          } catch (error) {
              console.error("Catálogo no disponible:", error);
              PRODUCTOS = [];
              state.catalogo = "error"; 
          }
          renderCategoryFilters();
          initHeroText();
          renderCatalog();
          updateCartBar();
      }
      iniciarCatalogo();
      /* ================= BOTÓN DE ARREPENTIMIENTO → CORREO ================= */
      const formWithdrawal = $("#formWithdrawal");
      if (formWithdrawal) {
        const statusBox = $("#withdrawalStatus");
        const submitBtn = formWithdrawal.querySelector('button[type="submit"]');
        const submitLabel = submitBtn.textContent;
        function showWithdrawalStatus(text, type) {
          statusBox.textContent = text;
          statusBox.className = "withdrawal-status withdrawal-status--" + type;
          statusBox.hidden = false;
          statusBox.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }
        function newWithdrawalCode(date) {
          const pad = n => String(n).padStart(2, "0");
          const stamp = date.getFullYear() + pad(date.getMonth() + 1) + pad(date.getDate());
          const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
          return `ARR-${stamp}-${rand}`;
        }
        function openMailClient(subject, body) {
          const link = document.createElement("a");
          link.href =
            `mailto:${ARREPENTIMIENTO.EMAIL}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;
          document.body.appendChild(link);
          link.click();
          link.remove();
        }
        async function sendWithdrawalByForm(subject, body, nombre, email) {
          const payload = {
            access_key: ARREPENTIMIENTO.WEB3FORMS_KEY,
            subject: subject,
            from_name: "Web Un Sapito",
            name: nombre,
            message: body
          };
          if (email) payload.email = email; // queda como "responder a"
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify(payload)
          });
          const json = await res.json().catch(() => ({}));
          if (!res.ok || !json.success) {
            throw new Error(json.message || "HTTP " + res.status);
          }
        }
        formWithdrawal.addEventListener("submit", async (e) => {
          e.preventDefault();
          const data = new FormData(formWithdrawal);
          // Trampa anti-spam: los humanos no ven este campo
          if (data.get("botcheck")) return;
          const field = (name, fallback = "") => (data.get(name) || "").toString().trim() || fallback;
          const ahora = new Date();
          const codigo = newWithdrawalCode(ahora);
          const nombre = field("name");
          const email = field("email");
          const subject = `Solicitud de arrepentimiento ${codigo} - ${nombre}`;
          const body = [
            "SOLICITUD DE ARREPENTIMIENTO (art. 16, Ley N.º 17.250, texto dado por la Ley N.º 20.531)",
            `Código de constancia: ${codigo}`,
            `Fecha y hora de la solicitud: ${ahora.toLocaleString("es-UY", { timeZone: "America/Montevideo" })}`,
            "",
            `Nombre completo: ${nombre}`,
            `Teléfono de contacto: ${field("phone")}`,
            `Correo electrónico: ${field("email", "No indicado")}`,
            `Factura / comprobante: ${field("invoice", "No especificado")}`,
            `Fecha de compra: ${field("purchaseDate")}`,
            `Fecha de entrega: ${field("deliveryDate", "No especificada")}`,
            `Productos: ${field("products")}`,
            `Comentarios: ${field("message", "Sin comentarios adicionales")}`
          ].join("\n");

          submitBtn.disabled = true;
          submitBtn.textContent = "Enviando...";
          try {
            if (!ARREPENTIMIENTO.WEB3FORMS_KEY) {
              throw new Error("Servicio de envío no configurado");
            }
            await sendWithdrawalByForm(subject, body, nombre, email);
            showWithdrawalStatus(
              `Recibimos tu solicitud.\nTu código de constancia es ${codigo}. ` +
              "Guardalo o sacá una captura de pantalla.\n" +
              "Nos vamos a comunicar con vos por los datos de contacto que indicaste.",
              "ok"
            );
            formWithdrawal.reset();
          } catch (error) {
            console.warn("Envío automático no disponible, se usa el correo del cliente:", error);
            showWithdrawalStatus(
              "Se abrirá tu aplicación de correo con el mensaje listo. " +
              `Enviala para dejar constancia (código ${codigo}).\n` +
              `Si no se abre, escribinos a ${ARREPENTIMIENTO.EMAIL} indicando ese código.`,
              "warn"
            );
            openMailClient(subject, body);
          } finally {
            submitBtn.disabled = false;
            submitBtn.textContent = submitLabel;
          }
        });
      }
(() => {
  // Año automático
  const year = document.getElementById("footerYear");
  if (year) {
    year.textContent = new Date().getFullYear();
  }
  // Referencias a los modales
  const modalByName = {
    about: document.getElementById("footerModalAbout"),
    terms: document.getElementById("footerModalTerms"),
    privacy: document.getElementById("footerModalPrivacy"),
    cookies: document.getElementById("footerModalCookies"),
    contact: document.getElementById("footerModalContact")
  };
  let previouslyFocused = null;
  let previousBodyOverflow = "";
  // Abrir modal
  function openModal(modal) {
    if (!modal) return;
    const alreadyOpen = document.querySelector(".footer-modal.is-open");
    if (alreadyOpen && alreadyOpen !== modal) {
      closeModal(alreadyOpen, false);
    }
    previouslyFocused = document.activeElement;
    previousBodyOverflow = document.body.style.overflow;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modal.querySelector("[data-footer-close]")?.focus();
  }
  // Cerrar modal
  function closeModal(modal, restoreFocus = true) {
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = previousBodyOverflow;
    if (restoreFocus) {
      previouslyFocused?.focus();
    }
  }
  // Botones que abren los modales
  document.querySelectorAll("[data-footer-open]").forEach(button => {
    button.addEventListener("click", () => {
      const modal = modalByName[button.dataset.footerOpen];
      openModal(modal);
    });
  });
  // Botones para cerrar y clic fuera del modal
  document.querySelectorAll(".footer-modal").forEach(modal => {
    modal.querySelectorAll("[data-footer-close]").forEach(button => {
      button.addEventListener("click", () => {
        closeModal(modal);
      });
    });
    modal.addEventListener("keydown", event => {
      if (event.key !== "Tab") return;
      const focusable = getFocusableElements(modal);
      if (!focusable.length) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && (document.activeElement === first || !modal.contains(document.activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !modal.contains(document.activeElement))) {
        event.preventDefault();
        first.focus();
      }
    });
    modal.addEventListener("click", event => {
      if (event.target === modal) {
        closeModal(modal);
      }
    });
  });
  // Enlaces sociales pendientes de configurar
  document.querySelectorAll("[data-demo-social]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const modal = modalByName.about;
      const note = modal?.querySelector(".footer-demo-note");
      if (note) {
        note.textContent =
          "Enlace de red social de prueba: agregar aquí la URL oficial de la cuenta antes de publicar.";
      }
      openModal(modal);
    });
  });
  // Cerrar con Escape
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;
    const openModalElement = document.querySelector(".footer-modal.is-open");
    if (openModalElement) {
      closeModal(openModalElement);
    }
  });
})();
/* =========================================
   GESTOR DE COOKIES - UN SAPITO
========================================= */
(() => {
  "use strict";
  // =====================================
  // CONFIGURACIÓN  (completar con tus IDs)
  // =====================================
  const META_PIXEL_ID = "";   // Ej: "123456789012345"  (vacío = no se carga)
  const GA4_ID = "";          // Ej: "G-XXXXXXXXXX"      (vacío = no se carga)
  const STORAGE_KEY = "unsapito_cookie_consent";
  const CONSENT_VERSION = 1;
  const CONSENT_MAX_AGE_DAYS = 365; // pasado este tiempo se vuelve a preguntar
  const modal = document.getElementById("cookieConsent");
  if (!modal) return;
  const dialog = modal.querySelector(".cookie-consent__dialog");
  const mainView = document.getElementById("cookieMainView");
  const preferencesView = document.getElementById("cookiePreferencesView");
  const analyticsInput = document.getElementById("cookieAnalytics");
  const marketingInput = document.getElementById("cookieMarketing");
  const acceptButton = document.getElementById("cookieAcceptAll");
  const rejectButton = document.getElementById("cookieReject");
  const configureButton = document.getElementById("cookieConfigure");
  const backButton = document.getElementById("cookieBack");
  const saveButton = document.getElementById("cookieSavePreferences");
  const policyLink = modal.querySelector("[data-cookie-policy]");
  const policyModal = document.getElementById("footerModalPrivacy");
  let previousFocus = null;
  let reopenAfterPolicy = false;
  // =====================================
  // UTILIDADES DE COOKIES
  // =====================================
  function setCookie(name, value, days) {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie =
      name + "=" + encodeURIComponent(value) +
      "; max-age=" + (days * 24 * 60 * 60) +
      "; path=/; SameSite=Lax" + secure;
  }
  function readCookie(name) {
    const match = document.cookie
      .split("; ")
      .find(row => row.startsWith(name + "="));
    return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
  }
  function deleteCookie(name) {
    const host = location.hostname;
    const parts = host.split(".");
    const domains = [undefined, host, "." + host];
    // También intenta con el dominio padre (ej: .unsapito.com)
    if (parts.length > 2) {
      domains.push("." + parts.slice(-2).join("."));
    }
    domains.forEach(domain => {
      document.cookie =
        name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" +
        (domain ? "; domain=" + domain : "");
    });
  }
  function deleteCookiesWhere(testFn) {
    document.cookie
      .split("; ")
      .map(row => row.split("=")[0])
      .filter(testFn)
      .forEach(deleteCookie);
  }
  // =====================================
  // LEER CONSENTIMIENTO GUARDADO
  // =====================================
  function getConsent() {
    let raw = readCookie(STORAGE_KEY);
    if (!raw) {
      try {
        raw = localStorage.getItem(STORAGE_KEY);
      } catch (error) {
        raw = null;
      }
    }
    if (!raw) return null;
    try {
      const consent = JSON.parse(raw);
      if (
        consent.version !== CONSENT_VERSION ||
        typeof consent.analytics !== "boolean" ||
        typeof consent.marketing !== "boolean"
      ) {
        return null;
      }
      const ageMs = Date.now() - new Date(consent.updatedAt).getTime();
      if (!(ageMs >= 0) || ageMs > CONSENT_MAX_AGE_DAYS * 24 * 60 * 60 * 1000) {
        return null;
      }
      return consent;
    } catch (error) {
      console.warn("No se pudo leer el consentimiento:", error);
      return null;
    }
  }
  // =====================================
  // GUARDAR CONSENTIMIENTO
  // =====================================
  function saveConsent(analytics, marketing) {
    const previous = getConsent();
    const consent = {
      version: CONSENT_VERSION,
      necessary: true,
      analytics: Boolean(analytics),
      marketing: Boolean(marketing),
      updatedAt: new Date().toISOString()
    };
    const serialized = JSON.stringify(consent);
    let stored = false;
    try {
      setCookie(STORAGE_KEY, serialized, CONSENT_MAX_AGE_DAYS);
      stored = readCookie(STORAGE_KEY) !== null;
    } catch (error) {
      console.warn("No se pudo guardar la cookie de consentimiento:", error);
    }
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
      stored = true;
    } catch (error) {
      console.warn("No se pudo guardar en localStorage:", error);
    }

    if (!stored) {
      console.error("No se pudo persistir el consentimiento; se aplica solo en esta visita.");
    }

    // Siempre se aplica y se cierra: el visitante nunca queda atrapado.
    applyConsent(consent, previous);
    closeModal();
    return stored;
  }
  // =====================================
  // CARGA / BLOQUEO DE SCRIPTS
  // =====================================
  let metaPixelLoaded = false;
  let ga4Loaded = false;

  function loadMetaPixel() {
    if (!META_PIXEL_ID || metaPixelLoaded) return;
    metaPixelLoaded = true;

    if (!window.fbq) {
      const fbq = function () {
        fbq.callMethod
          ? fbq.callMethod.apply(fbq, arguments)
          : fbq.queue.push(arguments);
      };

      window.fbq = fbq;
      window._fbq = fbq;
      fbq.push = fbq;
      fbq.loaded = true;
      fbq.version = "2.0";
      fbq.queue = [];

      const script = document.createElement("script");
      script.async = true;
      script.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(script);
    }

    window.fbq("consent", "grant");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  function unloadMetaPixel() {
    if (typeof window.fbq === "function") {
      window.fbq("consent", "revoke");
    }

    deleteCookiesWhere(name => name === "_fbp" || name === "_fbc");
  }

  function loadGoogleAnalytics() {
    if (!GA4_ID || ga4Loaded) return;

    ga4Loaded = true;
    window["ga-disable-" + GA4_ID] = false;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () {
      window.dataLayer.push(arguments);
    };

    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(GA4_ID);
    document.head.appendChild(script);

    window.gtag("js", new Date());
    window.gtag("config", GA4_ID, { anonymize_ip: true });
  }

  function unloadGoogleAnalytics() {
    if (GA4_ID) {
      window["ga-disable-" + GA4_ID] = true;
    }

    deleteCookiesWhere(name => name === "_ga" || name.startsWith("_ga_") || name === "_gid");
  }

  // =====================================
  // APLICAR PREFERENCIAS
  // =====================================

  function applyConsent(consent, previous = null) {
    // Marketing (Meta Pixel)
    if (consent.marketing) {
      loadMetaPixel();
    } else if (previous?.marketing || metaPixelLoaded) {
      unloadMetaPixel();
    }

    // Análisis (Google Analytics)
    if (consent.analytics) {
      loadGoogleAnalytics();
    } else if (previous?.analytics || ga4Loaded) {
      unloadGoogleAnalytics();
    }

    // Permite que otros módulos reaccionen al cambio
    window.dispatchEvent(
      new CustomEvent("unsapito:consent-changed", {
        detail: consent
      })
    );
  }

  // =====================================
  // ABRIR MODAL
  // =====================================

  function openModal(showPreferences = false) {
    previousFocus = document.activeElement;

    mainView.hidden = showPreferences;
    preferencesView.hidden = !showPreferences;

    const consent = getConsent();

    analyticsInput.checked = consent?.analytics ?? false;
    marketingInput.checked = consent?.marketing ?? false;

    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");

    document.body.classList.add("cookie-modal-open");

    requestAnimationFrame(() => {
      dialog.focus();
    });
  }

  // =====================================
  // CERRAR MODAL
  // =====================================

  function hideModal() {
    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");

    document.body.classList.remove("cookie-modal-open");
  }

  function closeModal() {
    hideModal();

    if (previousFocus && typeof previousFocus.focus === "function") {
      previousFocus.focus();
    }
  }

  // =====================================
  // BOTONES
  // =====================================

  acceptButton.addEventListener("click", () => {
    saveConsent(true, true);
  });

  rejectButton.addEventListener("click", () => {
    saveConsent(false, false);
  });

  configureButton.addEventListener("click", () => {
    mainView.hidden = true;
    preferencesView.hidden = false;
    dialog.focus();
  });

  backButton.addEventListener("click", () => {
    mainView.hidden = false;
    preferencesView.hidden = true;
    dialog.focus();
  });

  saveButton.addEventListener("click", () => {
    saveConsent(
      analyticsInput.checked,
      marketingInput.checked
    );
  });

  // =====================================
  // REABRIR DESDE EL FOOTER
  // =====================================

  document.querySelectorAll("[data-cookie-settings]").forEach(button => {
    button.addEventListener("click", () => {
      openModal(true);
    });
  });

  // =====================================
  // ENLACE A POLÍTICA DE COOKIES
  // =====================================

  /*
    La política de cookies está en la Política de privacidad (sección 7).
    Se oculta el aviso un momento, se abre la política y, al cerrarla,
    el aviso vuelve a aparecer para que el visitante elija.
  */

  if (policyLink) {
    policyLink.addEventListener("click", event => {
      event.preventDefault();

      const trigger = document.querySelector('[data-footer-open="privacy"]');

      if (!trigger) return;

      reopenAfterPolicy = true;
      hideModal();
      trigger.click();
    });
  }

  if (policyModal) {
    new MutationObserver(() => {
      if (reopenAfterPolicy && !policyModal.classList.contains("is-open")) {
        reopenAfterPolicy = false;
        openModal(false);
      }
    }).observe(policyModal, { attributes: true, attributeFilter: ["class"] });
  }

  // =====================================
  // TECLADO: ESCAPE Y TRAMPA DE FOCO
  // =====================================

  modal.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      /*
        No permitimos cerrar el aviso sin elegir.
        El visitante debe aceptar, rechazar o configurar.
      */
      event.preventDefault();
      return;
    }

    if (event.key !== "Tab") return;

    const focusables = Array.from(
      dialog.querySelectorAll("button, a[href], input, [tabindex]:not([tabindex='-1'])")
    ).filter(el => el.offsetParent !== null && !el.disabled);

    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && (document.activeElement === first || document.activeElement === dialog)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  // =====================================
  // API PÚBLICA (opcional)
  // =====================================

  window.unsapitoCookies = {
    getConsent,
    openSettings: () => openModal(true)
  };

  // =====================================
  // INICIALIZACIÓN: se ejecuta al abrir la página
  // =====================================

  const savedConsent = getConsent();

  if (savedConsent) {
    applyConsent(savedConsent, savedConsent);
  } else {
    openModal(false);
  }

})();

/* ================= ZOOM TIPO LUPA EN IMÁGENES DE PRODUCTO ================= */
(() => {
  const ZOOM_SCALE = 1.95; // Probá entre 1.7 y 2.3 según la resolución de tus fotos

  function setZoomOrigin(mediaEl, clientX, clientY) {
    const img = mediaEl.querySelector("img");
    if (!img) return;

    const rect = mediaEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const xPct = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));

    img.style.transformOrigin = `${xPct.toFixed(1)}% ${yPct.toFixed(1)}%`;
    img.style.transform = `scale(${ZOOM_SCALE})`;
  }

  function resetZoom(mediaEl) {
    mediaEl.classList.remove("is-zooming");
    const img = mediaEl.querySelector("img");
    if (!img) return;
    img.style.transformOrigin = "center center";
    img.style.transform = "scale(1)";
  }

  document.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const mediaEl = e.target.closest(".product-media");
    if (!mediaEl) return;

    mediaEl.classList.add("is-zooming");
    setZoomOrigin(mediaEl, e.clientX, e.clientY);
  });

  document.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "mouse") return;
    const mediaEl = e.target.closest?.(".product-media");
    if (mediaEl) resetZoom(mediaEl);
  }, true);

  document.addEventListener("pointercancel", (e) => {
    const mediaEl = e.target.closest?.(".product-media");
    if (mediaEl) resetZoom(mediaEl);
  }, true);
})();


// Fin del script.js