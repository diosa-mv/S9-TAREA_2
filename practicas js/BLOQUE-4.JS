// 1. Promedio de calificaciones mayores o iguales a 70
function promedioCalificaciones(calificaciones) {
  let suma = 0;
  let contador = 0;

  for (let i = 0; i < calificaciones.length; i++) {
    if (calificaciones[i] >= 70) {
      suma += calificaciones[i];
      contador++;
    }
  }

  const promedio = contador > 0 ? (suma / contador).toFixed(2) : 0;
  console.log(`Promedio de calificaciones ≥ 70: ${promedio}`);
}

promedioCalificaciones([65, 80, 90, 50, 75]);


// 2. Contar números negativos en una lista
function contarNegativosLista(numeros) {
  let negativos = 0;

  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] < 0) {
      negativos++;
    }
  }

  console.log(`Cantidad de números negativos: ${negativos}`);
}

contarNegativosLista([3, -5, 0, 7, -1, -8]);


// 3. Promedio de edades: mayores vs menores de edad
function promedioEdadesLista(edades) {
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

promedioEdadesLista([17, 20, 35, 15, 18]);


// 4. Mostrar tablas de multiplicar de varios números
function tablasDeMultiplicar(numeros) {
  for (let i = 0; i < numeros.length; i++) {
    const num = numeros[i];
    console.log(`\nTabla del ${num}:`);
    let fila = [];
    for (let j = 1; j <= 10; j++) {
      fila.push(num * j);
    }
    console.log(fila.join(", "));
  }
}

tablasDeMultiplicar([3, 5]);


// 5. Promedio de números pares e impares
function promedioParesImparesLista(numeros) {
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

promedioParesImparesLista([2, 5, 8, 9, 4, 7]);