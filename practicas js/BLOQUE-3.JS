// 1. Promedio de calificaciones mayores o iguales a 70
function promedioMayoresA70(notas) {
  let suma = 0;
  let contador = 0;
  
  for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 70) {
      suma += notas[i];
      contador++;
    }
  }
  
  const promedio = contador > 0 ? (suma / contador).toFixed(2) : 0;
  console.log(`Promedio de notas ≥ 70: ${promedio}`);
}

promedioMayoresA70([65, 80, 90, 50, 75]);


// 2. Contar cuántos números negativos se ingresan
function contarNegativos(valores) {
  let negativos = 0;
  
  for (let i = 0; i < valores.length; i++) {
    if (valores[i] < 0) {
      negativos++;
    }
  }
  
  console.log(`Cantidad de negativos: ${negativos}`);
}

contarNegativos([3, -5, 0, 7, -1, -8]);


// 3. Promedio de edades: mayores vs menores de edad
function promedioEdades(edades) {
  let sumaMayores = 0, sumaMenores = 0;
  let contMayores = 0, contMenores = 0;
  
  for (let i = 0; i < edades.length; i++) {
    if (edades[i] >= 18) {
      sumaMayores += edades[i];
      contMayores++;
    } else {
      sumaMenores += edades[i];
      contMenores++;
    }
  }
  
  const promMayores = contMayores > 0 ? (sumaMayores / contMayores).toFixed(2) : 0;
  const promMenores = contMenores > 0 ? (sumaMenores / contMenores).toFixed(2) : 0;
  
  console.log(`Promedio de mayores de edad: ${promMayores}`);
  console.log(`Promedio de menores de edad: ${promMenores}`);
}

promedioEdades([17, 20, 35, 15, 18]);


// 4. Mostrar la tabla de multiplicar de un número
function tablaMultiplicar(numero) {
  console.log(`Tabla del ${numero}:`);
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} × ${i} = ${numero * i}`);
  }
}

tablaMultiplicar(4);


// 5. Promedio de números pares e impares
function promedioParesEImpares(numeros) {
  let sumaPares = 0, sumaImpares = 0;
  let contPares = 0, contImpares = 0;
  
  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] % 2 === 0) {
      sumaPares += numeros[i];
      contPares++;
    } else {
      sumaImpares += numeros[i];
      contImpares++;
    }
  }
  
  const promPares = contPares > 0 ? (sumaPares / contPares).toFixed(2) : 0;
  const promImpares = contImpares > 0 ? (sumaImpares / contImpares).toFixed(2) : 0;
  
  console.log(`Promedio de pares: ${promPares}`);
  console.log(`Promedio de impares: ${promImpares}`);
}

promedioParesEImpares([2, 5, 8, 9, 4, 7]);