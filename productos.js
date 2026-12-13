/* ==========================================================================
   CATÁLOGO — Dulce Mamá
   --------------------------------------------------------------------------
   Estructura:  Categoría  →  Grupo (subcategoría)  →  Producto (sabor)  →  Opciones (tamaño)

   Para agregar un producto, copia uno completo (desde { hasta },) y cambia los datos.
   - id:          nombre corto sin espacios ni tildes, único (se usa en la dirección)
   - imagen:      "img/archivo.jpg"  (vacío = ilustración automática con "color")
   - color:       color de la ilustración mientras no haya foto
   - forma:       dibujo de la ilustración: torta | tarta | cheesecake | rollo | placa | kuchen
   - opciones:    cada tamaño con su precio. El primero es el que aparece "desde".
   - etiqueta:    texto chico sobre la foto (ej "Más pedida"). Vacío = nada.
   - destacado:   true = aparece en la portada
   - diasAnticipacion: (opcional) si este producto necesita más días de aviso
   - disponible:  false = aparece como "agotado" y no se puede agregar
   ========================================================================== */

// Tamaños y precios de las tortas de hojarasca (iguales para todos los sabores).
// Si cambian los precios, se cambian solo aquí.
const TAMANOS_TORTA = [
  { nombre: "8 personas",  precio: 23000 },
  { nombre: "15 personas", precio: 30000 },
  { nombre: "25 personas", precio: 40000 },
  { nombre: "40 personas", precio: 60000 }
];
const PORCION = [{ nombre: "Porción", precio: 3500 }];            // pasteles de hojarasca individuales
const PORCION_CHEESECAKE = [{ nombre: "Porción", precio: 3500 }]; // cheesecakes individuales

window.CATALOGO = {

  categorias: [
    { id: "tortas",       nombre: "Tortas hojarasca",  descripcion: "Capas de hojarasca con nuestros rellenos. Para 8, 15, 25 o 40 personas.", color: "#C98B5A", forma: "torta",      imagen: "img/cat-torta-pompadour.webp" },
    { id: "cheesecakes",  nombre: "Cheesecakes",        descripcion: "Fina base de galletas, suave mezcla de queso crema, bordes de chantilly y mermelada propia.",  color: "#7E3B63", forma: "cheesecake", imagen: "img/cat-cheesecake-frambuesa.webp" },
    { id: "tartaletas",   nombre: "Tartaletas y pie",   descripcion: "Pies con merengue suizo, tartaletas, kuchen y brazo de reina.",                               color: "#E2C14E", forma: "tarta",      imagen: "img/cat-pie-limon.webp" },
    { id: "postres",      nombre: "Postres",            descripcion: "Nuestro postre tres leches, para 8 o 20 personas.",                                           color: "#EAD7B5", forma: "torta",      imagen: "img/cat-tres-leches-grande.webp" },
    { id: "individuales", nombre: "Individuales",       descripcion: "Pasteles de hojarasca, cheesecakes y tres leches en porción individual.",                                  color: "#B8455F", forma: "placa",      imagen: "img/cat-pastel-lucuma-nuez.webp" }
  ],

  productos: [

    /* ===================== TORTAS HOJARASCA ===================== */
    {
      id: "torta-dulce-mama", categoria: "tortas", grupo: "Tortas hojarasca",
      nombre: "Torta Dulce Mamá",
      descripcion: "Delgadas capas de hojarasca, rellenas de mermelada de frambuesa, crema chantilly y manjar. Sin duda, te volverás adicta/o a este sabor.",
      imagen: "img/torta-dulce-mama.webp", color: "#B8455F", forma: "torta",
      etiqueta: "La de la casa", destacado: true, disponible: true,
      opcionTitulo: "¿Para cuántas personas?", opciones: TAMANOS_TORTA
    },
    {
      id: "torta-lucuma-nuez", categoria: "tortas", grupo: "Tortas hojarasca",
      nombre: "Torta De Hojarasca Lúcuma Nuez",
      descripcion: "Delgadas capas de hojarasca, rellenas de crema chantilly, lúcuma, manjar y nueces. Conservando la suavidad de la lúcuma y la crocancia de la nuez.",
      imagen: "img/torta-lucuma-nuez.webp", color: "#C98B5A", forma: "torta",
      etiqueta: "", destacado: true, disponible: true,
      opcionTitulo: "¿Para cuántas personas?", opciones: TAMANOS_TORTA
    },
    {
      id: "torta-manjar-nuez", categoria: "tortas", grupo: "Tortas hojarasca",
      nombre: "Torta De Hojarasca Manjar Nuez",
      descripcion: "Delgadas capas de hojarasca, rellenas de manjar, nueces y crema chantilly. Un sabor más tradicional y simple, pero a su vez igual de exquisito.",
      imagen: "img/torta-manjar-nuez.webp", color: "#A8703F", forma: "torta",
      etiqueta: "", destacado: false, disponible: true,
      opcionTitulo: "¿Para cuántas personas?", opciones: TAMANOS_TORTA
    },
    {
      id: "torta-chocolate", categoria: "tortas", grupo: "Tortas hojarasca",
      nombre: "Torta De Hojarasca Chocolate",
      descripcion: "Delgadas capas de hojarasca, rellenas de un suave chocolate con un pequeño toque de licor, manjar y crema chantilly. El licor le da un sabor como ningún otro.",
      imagen: "img/torta-chocolate.webp", color: "#5C3A2E", forma: "torta",
      etiqueta: "", destacado: true, disponible: true,
      opcionTitulo: "¿Para cuántas personas?", opciones: TAMANOS_TORTA
    },
    {
      id: "torta-pompadour", categoria: "tortas", grupo: "Tortas hojarasca",
      nombre: "Torta De Hojarasca Pompadour",
      descripcion: "Delgadas capas de hojarasca, rellenas de manjar, plátano y crema chantilly. La suavidad y cremosidad del plátano hacen de esta torta algo maravilloso.",
      imagen: "img/torta-pompadour-interior.webp", color: "#E2C27A", forma: "torta",
      etiqueta: "", destacado: false, disponible: true,
      opcionTitulo: "¿Para cuántas personas?", opciones: TAMANOS_TORTA
    },
    {
      id: "torta-maracuya", categoria: "tortas", grupo: "Tortas hojarasca",
      nombre: "Torta De Hojarasca Maracuyá",
      descripcion: "Delgadas capas de hojarasca, rellenas de manjar, crema chantilly y pulpa de maracuyá. La acidez y la dulzura son la característica de esta torta.",
      imagen: "img/torta-maracuya.webp", color: "#E8A33B", forma: "torta",
      etiqueta: "", destacado: false, disponible: true,
      opcionTitulo: "¿Para cuántas personas?", opciones: TAMANOS_TORTA
    },

    /* ===================== CHEESECAKES ===================== */
    {
      id: "cheesecake-berries", categoria: "cheesecakes", grupo: "Cheesecakes",
      nombre: "Cheesecake Berries",
      descripcion: "Base de galleta (chocolate o mantequilla), cubierto de una mezcla de mermelada de frambuesa, morones, frutillas, arándanos y copos de crema chantilly.",
      imagen: "img/cheesecake-berries.webp", color: "#7E3B63", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entero", precio: 27000 }]
    },
    {
      id: "cheesecake-frambuesa", categoria: "cheesecakes", grupo: "Cheesecakes",
      nombre: "Cheesecake Frambuesa",
      descripcion: "Base de galleta (chocolate o mantequilla), cubierto con mermelada de frambuesa y copos de crema chantilly.",
      imagen: "img/cheesecake-frambuesa.webp", color: "#B8455F", forma: "cheesecake",
      etiqueta: "Favorito", destacado: true, disponible: true,
      opciones: [{ nombre: "Entero", precio: 27000 }]
    },
    {
      id: "cheesecake-arandanos", categoria: "cheesecakes", grupo: "Cheesecakes",
      nombre: "Cheesecake Arándanos",
      descripcion: "Base de galleta (chocolate o mantequilla), cubierto con mermelada de arándanos y copos de crema chantilly.",
      imagen: "img/cheesecake-arandanos.webp", color: "#4D4F8C", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entero", precio: 27000 }]
    },
    {
      id: "cheesecake-manjar-nuez", categoria: "cheesecakes", grupo: "Cheesecakes",
      nombre: "Cheesecake Manjar Nuez",
      descripcion: "Base de galleta (chocolate o mantequilla), cubierto con manjar, nuez y copos de crema chantilly.",
      imagen: "img/cheesecake-manjar-nuez.webp", color: "#A8703F", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entero", precio: 27000 }]
    },
    {
      id: "cheesecake-maracuya", categoria: "cheesecakes", grupo: "Cheesecakes",
      nombre: "Cheesecake Maracuyá",
      descripcion: "Base de galleta de mantequilla, con una mezcla de queso crema y maracuyá, cubierto de pulpa de maracuyá y copos de crema chantilly.",
      imagen: "img/cheesecake-maracuya.webp", color: "#E8A33B", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entero", precio: 27000 }]
    },
    {
      id: "cheesecake-oreo", categoria: "cheesecakes", grupo: "Cheesecakes",
      nombre: "Cheesecake Oreo",
      descripcion: "Base de galleta Oreo, con una mezcla de queso crema y Oreo, cubierto con copos de crema chantilly y galleta Oreo molida.",
      imagen: "img/cheesecake-oreo.webp", color: "#3B302E", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entero", precio: 27000 }]
    },
    {
      id: "cheesecake-mix", categoria: "cheesecakes", grupo: "Cheesecakes",
      nombre: "Cheesecake Mix",
      descripcion: "Base de galleta (chocolate o mantequilla), dividido en cuatro trozos, cubierto con mermelada de berries, frambuesa, arándanos, manjar nuez y copos de crema chantilly.",
      imagen: "img/cheesecake-mix.webp", color: "#9C4A6B", forma: "cheesecake",
      etiqueta: "Para probar de todo", destacado: true, disponible: true,
      opciones: [{ nombre: "Entero", precio: 30000 }]
    },

    /* ===================== TARTALETAS Y PIE ===================== */
    {
      id: "pie-limon", categoria: "tartaletas", grupo: "Pies",
      nombre: "Pie De Limón",
      descripcion: "Delicada base de tartaleta, rellena con una mezcla de jugo de limón con leche condensada, cubierta de un fresco y esponjoso merengue suizo.",
      imagen: "img/pie-limon.webp", color: "#E9D36A", forma: "tarta",
      etiqueta: "", destacado: true, disponible: true,
      opciones: [{ nombre: "Entero", precio: 16000 }]
    },
    {
      id: "pie-maracuya", categoria: "tartaletas", grupo: "Pies",
      nombre: "Pie De Maracuyá",
      descripcion: "Delicada base de tartaleta, rellena con una mezcla de pulpa de maracuyá junto a leche condensada, cubierta de un fresco y esponjoso merengue suizo.",
      imagen: "img/pie-maracuya.webp", color: "#E8A33B", forma: "tarta",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entero", precio: 17000 }]
    },
    {
      id: "tartaleta-nuez", categoria: "tartaletas", grupo: "Tartaletas",
      nombre: "Tartaleta De Nuez",
      descripcion: "Delicada base de tartaleta, rellena de nueces y leche condensada. Una textura crujiente en la base y un relleno suave con el distintivo sabor de las nueces.",
      imagen: "img/tartaleta-nuez.webp", color: "#8A5A36", forma: "tarta",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entera", precio: 20000 }]
    },
    {
      id: "kuchen-manzana", categoria: "tartaletas", grupo: "Tartaletas",
      nombre: "Kuchen De Manzana",
      descripcion: "Delicada base de tartaleta, rellena con una mezcla de manzanas caramelizadas en canela, nueces y pasas. Ideal para los amantes de las frutas y frutos secos.",
      imagen: "img/kuchen-manzana.webp", color: "#C27C43", forma: "kuchen",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Entero", precio: 20000 }]
    },
    {
      id: "tartaleta-mixta", categoria: "tartaletas", grupo: "Tartaletas",
      nombre: "Tartaleta Mixta",
      descripcion: "Mix de tartaleta de nuez, kuchen de manzana, pie de limón y maracuyá. Opción ideal si quieres degustar de todo un poco.",
      imagen: "img/tartaleta-mixta.webp", color: "#D9A066", forma: "tarta",
      etiqueta: "", destacado: true, disponible: true,
      opciones: [{ nombre: "Entera", precio: 20000 }]
    },
    {
      id: "brazo-reina", categoria: "tartaletas", grupo: "Clásicos",
      nombre: "Brazo De Reina",
      descripcion: "Esponjoso bizcocho de vainilla, relleno de manjar y cubierto de coco rallado. La clásica pero infalible receta de brazo de reina tradicional, con un toque más hogareño.",
      imagen: "img/brazo-reina.webp", color: "#D9A066", forma: "rollo",
      etiqueta: "", destacado: false, disponible: true,
      opciones: [{ nombre: "Unidad", precio: 15000 }]
    },

    /* ===================== POSTRES ===================== */
    {
      id: "tres-leches", categoria: "postres", grupo: "Postres",
      nombre: "Postre Tres Leches",
      descripcion: "Suave bizcocho de vainilla, humectado con la clásica mezcla de las tres leches, en su interior un delicado relleno de manjar, cubierto con merengue suizo, almendras laminadas y frutillas frescas. El de 20 personas se entrega en pyrex de vidrio (31x21x6 cm) con una garantía de $5.000 que se devuelve si el recipiente vuelve sin picaduras, trizaduras ni señales de deterioro, y sin haber cocinado productos salados en él.",
      imagen: "img/tres-leches.webp", color: "#EAD7B5", forma: "torta",
      etiqueta: "", destacado: true, disponible: true,
      opcionTitulo: "¿Para cuántas personas?",
      // cada tamaño muestra su propia foto
      opciones: [
        { nombre: "8 personas",  precio: 20000, imagen: "img/tres-leches.webp" },
        { nombre: "20 personas", precio: 32000, imagen: "img/tres-leches-grande.webp" }
      ]
    },

    /* ===================== INDIVIDUALES: pasteles hojarasca (porción) ===================== */
    {
      id: "pastel-dulce-mama", categoria: "individuales", grupo: "Pasteles hojarasca",
      nombre: "Pastel Dulce Mamá",
      descripcion: "Delgadas capas de hojarasca, rellenas de mermelada de frambuesa, crema chantilly y manjar. Sin duda, te volverás adicta/o a este sabor.",
      imagen: "img/pastel-dulce-mama.webp", color: "#B8455F", forma: "placa",
      etiqueta: "", destacado: true, disponible: true, opciones: PORCION
    },
    {
      id: "pastel-lucuma-nuez", categoria: "individuales", grupo: "Pasteles hojarasca",
      nombre: "Pastel Lúcuma Nuez",
      descripcion: "Delgadas capas de hojarasca, rellenas de crema chantilly, lúcuma, manjar y nueces. Conservando la suavidad de la lúcuma y la crocancia de la nuez.",
      imagen: "img/pastel-lucuma-nuez.webp", color: "#C98B5A", forma: "placa",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION
    },
    {
      id: "pastel-chocolate", categoria: "individuales", grupo: "Pasteles hojarasca",
      nombre: "Pastel De Chocolate",
      descripcion: "Delgadas capas de hojarasca, rellenas de un suave chocolate con un pequeño toque de licor, manjar y crema chantilly.",
      imagen: "img/pastel-chocolate.webp", color: "#5C3A2E", forma: "placa",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION
    },
    {
      id: "pastel-pompadour", categoria: "individuales", grupo: "Pasteles hojarasca",
      nombre: "Pastel Pompadour",
      descripcion: "Delgadas capas de hojarasca, rellenas de manjar, plátano y crema chantilly.",
      imagen: "img/pastel-pompadour.webp", color: "#E2C27A", forma: "placa",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION
    },
    {
      id: "pastel-maracuya", categoria: "individuales", grupo: "Pasteles hojarasca",
      nombre: "Pastel Maracuyá",
      descripcion: "Delgadas capas de hojarasca, rellenas de manjar, crema chantilly y pulpa de maracuyá.",
      imagen: "img/pastel-maracuya.webp", color: "#E8A33B", forma: "placa",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION
    },
    {
      id: "caja-pasteles", categoria: "individuales", grupo: "Pasteles hojarasca",
      nombre: "Caja De Pasteles",
      descripcion: "Caja con 3 pasteles de hojarasca. Elige los sabores que quieras: pueden ser 3 distintos o repetir tu favorito.",
      imagen: "img/caja-pasteles.webp", color: "#C98B5A", forma: "placa",
      etiqueta: "Ideal para regalar", destacado: false, disponible: true,
      opciones: [{ nombre: "Caja de 3", precio: 11000 }],
      // El cliente elige qué pasteles van en la caja (se pueden repetir).
      // "id" = el pastel individual: si hay pasteles "Disponible hoy", se puede armar la caja para hoy con ellos.
      sabores: { cantidad: 3, titulo: "Elige los 3 pasteles de tu caja",
        opciones: [
          { nombre: "Dulce Mamá",  id: "pastel-dulce-mama" },
          { nombre: "Lúcuma Nuez", id: "pastel-lucuma-nuez" },
          { nombre: "Chocolate",   id: "pastel-chocolate" },
          { nombre: "Pompadour",   id: "pastel-pompadour" },
          { nombre: "Maracuyá",    id: "pastel-maracuya" }
        ] }
    },
    /* ===================== INDIVIDUALES: cheesecakes (porción) ===================== */
    {
      id: "cheesecake-individual-berries", categoria: "individuales", grupo: "Cheesecakes",
      nombre: "Cheesecake Berries Individual",
      descripcion: "Base de galleta, cubierto de una mezcla de mermelada de frambuesa, morones, frutillas, arándanos y copos de crema chantilly.",
      imagen: "img/cheesecake-individual-berries.webp", color: "#7E3B63", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION_CHEESECAKE
    },
    {
      id: "cheesecake-individual-frambuesa", categoria: "individuales", grupo: "Cheesecakes",
      nombre: "Cheesecake Frambuesa Individual",
      descripcion: "Base de galleta, cubierto con mermelada de frambuesa y copos de crema chantilly.",
      imagen: "img/cheesecake-individual-frambuesa.webp", color: "#B8455F", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION_CHEESECAKE
    },
    {
      id: "cheesecake-individual-arandanos", categoria: "individuales", grupo: "Cheesecakes",
      nombre: "Cheesecake Arándanos Individual",
      descripcion: "Base de galleta, cubierto con mermelada de arándanos y copos de crema chantilly.",
      imagen: "img/cheesecake-individual-arandanos.webp", color: "#4D4F8C", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION_CHEESECAKE
    },
    {
      id: "cheesecake-individual-manjar-nuez", categoria: "individuales", grupo: "Cheesecakes",
      nombre: "Cheesecake Manjar Nuez Individual",
      descripcion: "Base de galleta, cubierto con manjar, nuez y copos de crema chantilly.",
      imagen: "img/cheesecake-individual-manjar-nuez.webp", color: "#A8703F", forma: "cheesecake",
      etiqueta: "", destacado: false, disponible: true, opciones: PORCION_CHEESECAKE
    },
    /* ===================== INDIVIDUALES: tres leches (porción) ===================== */
    {
      id: "tres-leches-individual", categoria: "individuales", grupo: "Tres leches",
      nombre: "Tres Leches Individual",
      descripcion: "Suave bizcocho de vainilla, humectado con la clásica mezcla de las tres leches, con relleno de manjar, cubierto con merengue suizo, almendras laminadas y frutillas frescas. En porción individual.",
      imagen: "img/tres-leches-individual.webp", color: "#EAD7B5", forma: "placa",
      etiqueta: "", destacado: false, disponible: true, opciones: [{ nombre: "Porción", precio: 3500 }]
    }
  ]
};
