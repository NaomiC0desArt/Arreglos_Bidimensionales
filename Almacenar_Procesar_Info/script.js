/*Almacenar y procesar información
Desarrollar una aplicación que permita almacenar y procesar información, utilizando ciclos anidados para recorrer la matriz e identificar elementos clave como el valor máximo y mínimo, junto con sus posiciones dentro de la estructura.

Solicitar al usuario ingresar el número de filas y columnas de una matriz bidimensional de enteros.
Crear la matriz con las dimensiones indicadas y permite ingresar los valores manualmente por teclado.
Mostrar la matriz completa por pantalla, organizada en forma tabular.
Recorre la matriz utilizando ciclos anidados para:
Determinar el valor mayor de la matriz y su posición (índice de fila y columna).
Determinar el valor menor de la matriz y su posición.
Imprimir por pantalla ambos resultados, indicando claramente el valor y su ubicación. */


function solicitarDimension(dimension) {
    const valor = parseInt(prompt(`Ingrese el número de ${dimension}:`));
    if (isNaN(valor) || valor <= 0) {
        console.log(`Número de ${dimension} inválido.`);
        return null;
    }
    return valor;
}

function solicitarValor(i, j) {
    let valor = parseInt(prompt(`Valor en posición [${i}][${j}]:`));
    while (isNaN(valor)) {
        valor = parseInt(prompt(`Valor inválido. Intente nuevamente para [${i}][${j}]:`));
    }
    return valor;
}

function crearMatriz(filas, columnas) {
    const matriz = [];
    for (let i = 0; i < filas; i++) {
        const fila = [];
        for (let j = 0; j < columnas; j++) {
            fila.push(solicitarValor(i, j));
        }
        matriz.push(fila);
    }
    return matriz;
}

function mostrarMatriz(matriz) {
    console.log("\n==== Matriz generada =====");
    matriz.forEach(fila => console.log(fila.join('\t')));
}

function encontrarMinMax(matriz) {
    let max = matriz[0][0];
    let min = matriz[0][0];
    let posMax = { fila: 0, columna: 0 };
    let posMin = { fila: 0, columna: 0 };

    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            const valor = matriz[i][j];
            if (valor > max) {
                max = valor;
                posMax = { fila: i, columna: j };
            }
            if (valor < min) {
                min = valor;
                posMin = { fila: i, columna: j };
            }
        }
    }

    return { max, posMax, min, posMin };
}

function mostrarResultados(extremos) {
    console.log("\nResultados");
    console.log(`Valor máximo: ${extremos.max} en posición [${extremos.posMax.fila}][${extremos.posMax.columna}]`);
    console.log(`Valor mínimo: ${extremos.min} en posición [${extremos.posMin.fila}][${extremos.posMin.columna}]`);
}

function procesarMatriz() {
    const filas = solicitarDimension("filas");
    const columnas = solicitarDimension("columnas");

    if (filas === null || columnas === null) return;

    const matriz = crearMatriz(filas, columnas);
    mostrarMatriz(matriz);

    const extremos = encontrarMinMax(matriz);
    mostrarResultados(extremos);
}

procesarMatriz();