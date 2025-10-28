// 1. Contar caracteres de una frase publicitaria
function contarCaracteres(frase) {
  const cantidad = frase.length;
  return `La frase tiene ${cantidad} caracteres.`;
}
console.log(contarCaracteres("La tecnología avanza"));


// 2. Contar apariciones de una vocal en un título
function contarVocal(titulo, vocal) {
  const contador = titulo.toLowerCase().split(vocal.toLowerCase()).length - 1;
  return `La vocal '${vocal}' aparece ${contador} veces.`;
}
console.log(contarVocal("Programación avanzada", "a"));


// 3. Invertir un nombre de producto
function invertirTexto(texto) {
  return texto.split("").reverse().join("");
}
console.log(invertirTexto("Laptop"));


// 4. Comparar nombres de ciudades por longitud
function compararCiudades(ciudad1, ciudad2) {
  if (ciudad1.length > ciudad2.length) {
    return `La palabra '${ciudad1}' tiene más letras.`;
  } else if (ciudad2.length > ciudad1.length) {
    return `La palabra '${ciudad2}' tiene más letras.`;
  } else {
    return `Ambas palabras tienen la misma cantidad de letras.`;
  }
}
console.log(compararCiudades("Milagro", "Guayaquil"));


// 5. Obtener iniciales de un cargo profesional
function obtenerIniciales(cargo) {
  const palabras = cargo.split(" ");
  const iniciales = palabras.map(p => p[0].toUpperCase()).join(".") + ".";
  return iniciales;
}
console.log(obtenerIniciales("Director General Académico"));