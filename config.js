/* ==========================================================================
   CONFIGURACIÓN DE LA TIENDA — Dulce Mamá
   --------------------------------------------------------------------------
   Este es el archivo para cambiar textos, colores, horarios, delivery y pagos.
   Reglas simples:
   - Cambia solo lo que está entre comillas "..." o los números.
   - No borres comas ni llaves { } [ ].
   - Guarda y recarga la página para ver el cambio.
   ========================================================================== */

window.TIENDA = {

  /* ---------- Datos del negocio ---------- */
  negocio: {
    nombre: "Dulce Mamá",
    lema: "",                         // texto chico bajo el nombre (vacío = no se muestra)
    sitio: "https://www.dulcemama.cl",  // dirección de la página (para los links del aviso)
    whatsapp: "56988697754",          // sin + ni espacios: 569XXXXXXXX
    telefono: "+56 9 8869 7754",
    email: "",                        // opcional
    instagram: "dulce.mamaa",         // solo el usuario, sin @ (vacío = no se muestra)
    direccion: "Ingeniero Pedro Gallo 5327, Maipú",
    mapa: "Ingeniero Pedro Gallo 5327, Maipú, Región Metropolitana, Chile", // lo que se busca en Google Maps
    horario: [
      ["Martes a domingo", "10:00 – 20:00"],
      ["Lunes", "Cerrado"]
    ]
  },

  /* ---------- Colores y letras ----------
     Puedes probar colores en https://htmlcolorcodes.com y pegar el código. */
  tema: {
    // Colores del logo: celeste, rosado y morado pastel, con negro y blanco.
    colores: {
      fondo:       "#FFFAFC",   // fondo general (blanco rosado)
      fondoAlt:    "#E9F6F9",   // franjas alternadas (celeste pastel)
      tarjeta:     "#FFFFFF",   // fondo de tarjetas
      texto:       "#1E1A22",   // texto principal (casi negro)
      textoSuave:  "#5F5868",   // texto secundario
      acento:      "#B8457A",   // botones y destacados (rosado del logo, más intenso para que se lea)
      acentoTexto: "#FFFFFF",   // texto sobre los botones
      acentoSuave: "#FCE6EF",   // fondos rosado pastel
      dorado:      "#A58BDB",   // detalles (morado pastel del lazo)
      linea:       "#E9E1EE",   // bordes
      celeste:     "#BEE5EB",   // celeste del logo
      morado:      "#E7DEF8"    // morado pastel suave
    },
    // Fuentes de Google Fonts (https://fonts.google.com). Escribe el nombre exacto.
    fuenteTitulos: "Fraunces",
    fuenteTexto: "DM Sans",
    fuenteMarca: "Lobster",     // letra del nombre "Dulce Mamá" (parecida al logo)
    redondeo: "18px"            // qué tan redondeadas son las esquinas
  },

  /* ---------- Logo ---------- */
  logo: {
    normal: "img/koala.webp",            // koala con pie de limón
    navidad: "img/koala-navidad.webp"    // koala navideño
  },

  /* ---------- Temporada de Navidad ----------
     Entre estas fechas (mes-día) la página se ve navideña: koala navideño, saludo
     arriba y detalles de nieve. Se repite sola cada año. */
  navidad: {
    activo: true,
    desde: "12-01",     // 1 de diciembre
    hasta: "01-01",     // hasta el 1 de enero inclusive; el 2 de enero vuelve a la normalidad
    saludo: "¡Felices fiestas! Reserva tu postre de Navidad y Año Nuevo con tiempo"
  },

  /* ---------- Boleta o factura ----------
     Apagado por ahora. Para mostrarlo en la reserva, cambia activo a true.
     - Boleta: no pide datos extra.
     - Factura: pide RUT de la empresa (se valida), razón social, giro, dirección comercial y correo.
     Los datos llegan en las notas del pedido (planilla, app y WhatsApp de aviso). */
  documento: {
    activo: false,
    textoBoleta: "Para personas. No necesitas datos extra.",
    textoFactura: "Para empresas. Te pedimos los datos de facturación."
  },

  /* ---------- Portada ---------- */
  inicio: {
    etiqueta: "Reservas con 2 días de anticipación",
    titulo: "Tortas y pasteles hechos en casa, para tus mejores momentos",
    subtitulo: "Hojarasca crujiente, manjar casero y fruta de verdad. Elige tu sabor, reserva el día y nosotras nos encargamos del resto.",
    imagen: "img/torta-pompadour.webp",   // foto grande de la portada
    boton: "Ver el catálogo"
  },

  /* ---------- Acerca de nosotros ---------- */
  nosotros: {
    titulo: "Dulce Mamá",
    parrafos: [
      "Nació en el corazón de nuestro hogar, inspirada en las recetas de mi abuela que siempre endulzaron cada celebración.",
      "Hoy honramos ese legado haciendo todo a mano, con dedicación y respeto por cada detalle. Trabajamos bajo reserva para preparar cada pedido con calma, con ingredientes reales y todo nuestro amor.",
      "Para que en cada bocado sientas el calor y el sabor de algo artesanal, no industrializado."
    ],
    imagen: "img/tartaleta-mixta.webp",
    destacados: [
      ["Hecho a mano", "Cada torta se prepara para tu pedido, no hay stock guardado."],
      ["Ingredientes reales", "Manjar, crema, nueces y fruta natural, sin atajos."],
      ["Recetas de familia", "Sabores clásicos chilenos, como los de siempre."]
    ]
  },

  /* ---------- Reservas (calendario y horas) ---------- */
  reservas: {
    diasAnticipacion: 2,        // primer día que se puede elegir: hoy + 2
    diasMaximos: 60,            // hasta cuántos días hacia adelante
    reservarDesde: "2026-12-22", // agenda llena: primer día que se puede elegir (vacío "" = normal). Lo "Disponible hoy" se puede pedir igual.
    diasCerrados: [1],          // 0=domingo 1=lunes ... 6=sábado  (lunes cerrado)
    fechasCerradas: [],         // días sin atención, ej: ["2027-02-15"] (los feriados se atiende normal)
    horarios: ["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00"],   // última hora 19:00 porque se cierra a las 20:00
    horariosPorDia: {           // si un día tiene horario distinto, ej:  6: ["10:00", "11:00"]
    },

    /* Agenda de fechas especiales (Navidad, Año Nuevo, Día de la Madre…).
       "cierre": último día en que se puede pedir para esa fecha.
       Desde el día siguiente al cierre, esa fecha ya no se puede elegir.
       El aviso se muestra en la página hasta que pasa la última fecha. */
    agenda: {
      activo: true,
      titulo: "Agenda Navidad y Año Nuevo",
      texto: "Para estas fechas trabajamos con agenda. Reserva con tiempo: la agenda se cierra tres días antes de cada fecha.",
      fechas: [
        { fecha: "2026-12-24", nombre: "Navidad",    cierre: "2026-12-21" },
        { fecha: "2026-12-31", nombre: "Año Nuevo",  cierre: "2026-12-28" }
      ]
    }
  },

  /* ---------- Disponible hoy ----------
     Productos ya hechos, listos para hoy mismo. El stock se marca desde el
     panel (tusitio/#/admin), no aquí. Solo se muestran durante el día en que
     se publicaron. */
  disponibleHoy: {
    activo: true,
    titulo: "Disponible hoy",
    texto: "Productos listos para retirar o recibir hoy mismo. Pocas unidades, sin esperar la reserva.",
    margenMinutos: 60,          // para hoy: la hora elegida debe ser al menos 60 min después de ahora
    // Solo para probar la página mientras no esté conectada la planilla:
    ejemplo: [
      { id: "torta-lucuma-nuez",    opcion: "15 personas",    stock: 2 },
      { id: "cheesecake-frambuesa", opcion: "Entero",         stock: 1 },
      { id: "pastel-dulce-mama",    opcion: "Porción",        stock: 6 }
    ]
  },

  /* ---------- Eventos y banquetería ----------
     Cotizaciones para grupos (coffee break, cumpleaños, empresas…).
     No es una compra: el cliente arma su cotización y te llega por WhatsApp.
     "tramos": el precio por persona según cuántas personas son (desde X personas).
     ⚠️ Los valores son DE EJEMPLO: cámbialos cuando definan los formatos. */
  eventos: {
    activo: false,              // true = se muestra la sección Eventos (apagada por ahora)
    menu: "Eventos",
    titulo: "Eventos y banquetería",
    bajada: "Coffee breaks, cumpleaños, reuniones de trabajo y celebraciones. Arma tu cotización con nuestros bocados dulces y salados, hechos a mano para tu grupo.",
    diasAnticipacion: 5,
    minimoPersonas: 10,
    maximoPersonas: 200,
    tiposEvento: ["Coffee break", "Cumpleaños", "Reunión de trabajo", "Bautizo o matrimonio", "Fiestas de fin de año", "Otro"],
    aviso: "Valores referenciales. Te confirmamos el precio final y el detalle por WhatsApp.",
    formatos: [
      {
        id: "dulce", nombre: "Opción dulce", color: "#B8455F", forma: "placa",
        descripcion: "Una selección de nuestros pasteles en formato bocado, ideal para el café o el cierre de tu evento.",
        incluye: ["Pastelitos de hojarasca", "Mini cheesecakes", "Mini pie de limón y maracuyá", "Tartaletas de nuez"],
        tramos: [
          { desde: 10,  precio: 4500, bocados: 4 },
          { desde: 30,  precio: 4100, bocados: 4 },
          { desde: 60,  precio: 3800, bocados: 4 },
          { desde: 100, precio: 3500, bocados: 4 }
        ]
      },
      {
        id: "salado", nombre: "Opción salada", color: "#9C6B43", forma: "kuchen",
        descripcion: "Bocados salados caseros para recibir a tus invitados o acompañar un coffee break.",
        incluye: ["Empanaditas de pino, pollo y queso", "Mini quiches", "Pan amasado y dobladitas", "Mini lasañas"],
        tramos: [
          { desde: 10,  precio: 5500, bocados: 5 },
          { desde: 30,  precio: 5000, bocados: 5 },
          { desde: 60,  precio: 4600, bocados: 5 },
          { desde: 100, precio: 4300, bocados: 5 }
        ]
      }
    ]
  },

  /* ---------- Entrega ---------- */
  entrega: {
    retiro: {
      activo: true,
      texto: "Retira en nuestro local, sin costo."
    },
    delivery: {
      activo: true,
      texto: "Te lo llevamos a tu casa.",
      /* Igual que en la app: el cliente escribe su dirección y se calcula la ruta en auto
         desde el taller. Se cobra la bencina de ida y vuelta + la comisión, redondeado
         hacia arriba de 500 en 500:
           (km de ida × 2 ÷ rendimiento × precio de la bencina) + comisión            */
      envio: {
        lat: -33.4722, lon: -70.7426,   // punto de salida: Ingeniero Pedro Gallo 5327, Maipú
        rendimiento: 14,                // km por litro (Renault Symbol 2015, 1.6)
        bencina: 1600,                  // $ por litro
        comision: 1000,                 // $ por envío
        paso: 500,                      // redondeo hacia arriba
        maxKm: 30                       // más lejos que esto (km de ida) = te cotizamos por WhatsApp
      },
      /* Comunas que el cliente puede elegir. La dirección se busca SOLO dentro de la comuna
         elegida (así no se confunde con calles del mismo nombre en otra comuna).
         "Otra comuna" = te cotizamos por WhatsApp. */
      comunas: ["Maipú", "Cerrillos", "Estación Central", "Pudahuel", "Lo Prado", "Quinta Normal",
        "Cerro Navia", "Santiago", "Pedro Aguirre Cerda", "Lo Espejo", "San Miguel", "La Cisterna",
        "El Bosque", "San Ramón", "La Granja", "San Joaquín", "La Pintana", "La Florida", "Macul",
        "Ñuñoa", "Providencia", "Las Condes", "Vitacura", "La Reina", "Peñalolén", "Lo Barnechea",
        "Independencia", "Recoleta", "Conchalí", "Huechuraba", "Renca", "Quilicura",
        "Puente Alto", "San Bernardo", "Padre Hurtado", "Peñaflor", "Calera de Tango", "Talagante", "Lampa", "Colina"],
      textoCotizar: "Te escribimos por WhatsApp con el valor del delivery antes de confirmar."
    }
  },

  /* ---------- Formas de pago ----------
     Para activar una, cambia  activo: false  por  activo: true.
     "link" sirve para un link de pago (Webpay, Mercado Pago, etc.). */
  pagos: [
    {
      id: "transferencia", nombre: "Transferencia", activo: true,
      descripcion: "Te mostramos los datos al confirmar. La reserva queda lista al recibir el comprobante.",
      plazoHoras: 2,            // tiempo que tiene el cliente para transferir
      datos: [
        ["Nombre", "Dulce Mamá"],
        ["RUT", "78.275.981-7"],
        ["Banco", "Mercado Pago"],
        ["Tipo de cuenta", "Cuenta Vista"],
        ["Número", "1057545481"],
        ["Correo", "dulcemamaa@gmail.com"]
      ]
    },
    {
      id: "efectivo", nombre: "Efectivo", activo: true,
      descripcion: "Pagas al retirar o al recibir tu pedido."
    },
    {
      id: "webpay", nombre: "Tarjeta (Webpay)", activo: false,
      proximamente: "Disponible desde enero",
      descripcion: "Paga con débito o crédito en línea.",
      link: ""
    },
    {
      id: "debito", nombre: "Débito o crédito en el local", activo: false,
      proximamente: "Disponible desde enero",
      descripcion: "Pagas con tarjeta al retirar."
    }
  ],

  /* ---------- Cómo llegan los pedidos ----------
     googleScript: dirección de la planilla de Google (ver GUIA.md). Con ella:
       - cada pedido queda anotado y te llega un WhatsApp de aviso,
       - funciona el panel (#/admin) para confirmar pagos y marcar stock.
     Mientras esté vacío, la página funciona en "modo prueba": el cliente
     envía el pedido por WhatsApp y el panel guarda todo solo en ese aparato. */
  pedidos: {
    whatsapp: true,
    googleScript: "https://script.google.com/macros/s/AKfycbxsQMworA7oWuama4Ia3v8EIZAl5pgQecWdMijrMysS2grdSoffXkpDZe70fgg6dkw8NQ/exec"
  }
};
