// 1. Contar caracteres de varias frases publicitarias
function contarCaracteresFrases(frases) {
  frases.forEach(frase => {
    console.log(`"${frase}" → ${frase.length} caracteres`);
  });
}

contarCaracteresFrases(["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]);


// 2. Contar apariciones de una vocal en cada título
function contarVocalEnTitulos(titulos, vocal) {
  titulos.forEach(titulo => {
    const veces = titulo.toLowerCase().split(vocal.toLowerCase()).length - 1;
    console.log(`"${titulo}" → ${veces} ${veces === 1 ? "vez" : "veces"} la '${vocal}'`);
  });
}

contarVocalEnTitulos(["Programación avanzada", "Desarrollo web", "Análisis de datos"], 'a');


// 3. Invertir los nombres de varios productos
function invertirProductos(productos) {
  productos.forEach(producto => {
    const invertido = producto.split("").reverse().join("");
    console.log(`"${producto}" → "${invertido}"`);
  });
}

invertirProductos(["Laptop", "Celular", "Tablet"]);


// 4. Comparar longitudes de nombres de ciudades
function ciudadConMasLetras(ciudades) {
  let mayor = ciudades[0];
  for (let i = 1; i < ciudades.length; i++) {
    if (ciudades[i].length > mayor.length) {
      mayor = ciudades[i];
    }
  }
  console.log(`La ciudad con más letras es '${mayor}' (${mayor.length} letras).`);
}

ciudadConMasLetras(["Milagro", "Guayaquil", "Quito", "Cuenca"]);


// 5. Obtener iniciales de varios cargos profesionales
function inicialesDeCargos(cargos) {
  cargos.forEach(cargo => {
    const iniciales = cargo.split(" ").map(p => p[0].toUpperCase()).join(".") + ".";
    console.log(`"${cargo}" → ${iniciales}`);
  });
}

inicialesDeCargos(["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]);