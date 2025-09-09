//1. Algoritmo para imprimir números del 1 al 10

let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 10);

console.log("----------");


//2. Algoritmo para sumar los primeros 10 números

let suma = 0;
let j = 1;
do {
    suma += j;
    j++;
} while (j <= 10);
console.log("La suma de los primeros 10 números es: " + suma);
console.log("----------");


//3. Algoritmo para generar la tabla de un numero dado por argumento en una función

function tablaDeMultiplicar(numero) {
    let k = 3;
    do {
        console.log(numero + " x " + k + " = " + (numero * k));
        k++;
    } while (k <= 10);
}
tablaDeMultiplicar(3);

console.log("----------");

//4. Algoritmo para contar ocurrencias de 'a' en un texto

function contarA(texto) {
    let contador = 0;
    let l = 0;
    do {
        if (texto[l].toLowerCase() === 'a') {
            contador++;
        }
        l++;
    } while (l < texto.length);
    return contador;
}
let texto = "alejo sale a buscar la tarea a la casa de su amigo";
console.log("El número de ocurrencias de 'a' en el texto es: " + contarA(texto));
console.log("----------");


//5. Algoritmo para calcular el factorial de un número

function factorial(n) {
    let resultado = 1;
    let m = 1;
    do {
        resultado *= m;
        m++;
    } while (m <= n);
    return resultado;
}
console.log("El factorial de 5 es: " + factorial(5));
console.log("----------");


//6. Escribe una función que reciba un array de números y devuelva un nuevo array que contenga solo los números pares.

function filtrarPares(array) {
    let pares = [];
    let n = 0;
    do {
        if (array[n] % 2 === 0) {
            pares.push(array[n]);
        }
        n++;
    }
    while (n < array.length);
    return pares;
}
let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Números pares: " + filtrarPares(numeros));
console.log("----------");


//7. Implementa una función que calcule la suma de los cuadrados de los primeros N números naturales.

function sumaCuadrados(N) {
    let suma = 0;
    let o = 1;
    do {
        suma += o * o;
        o++;
    } while (o <= N);
    return suma;
}   
console.log("La suma de los cuadrados de los primeros 5 números naturales es: " + sumaCuadrados(5));
console.log("----------");

//8. Escribe una función que calcule la potencia de un número (base^exponente) utilizando un ciclo for, sin usar el operador de potencia **.

function potencia(base, exponente) {
    let resultado = 1;
    let p = 1;
    do {
        resultado *= base;
        p++;
    } while (p <= exponente);
    return resultado;
}
console.log("2 elevado a la 3 es: " + potencia(2, 3));
console.log("----------");

//9. Desarrolla una función que genere y devuelva los primeros N términos de la serie de Fibonacci.

function fibonacci(N) {
    let fib = [0, 1];
    let q = 2;
    do {
        fib[q] = fib[q - 1] + fib[q - 2];
        q++;
    } while (q < N);
    return fib.slice(0, N);
}
console.log("Los primeros 7 términos de la serie de Fibonacci son: " + fibonacci(7));
console.log("----------");

//10. Desarrolla una función que genere el total de las tablas de multiplicar dado un numero entero.

function tablasMultiplicar(numero) {
    let resultadoTablas = [];
    let r = 1;
    do {
        let tabla = [];
        let s = 1;
        do {
            tabla.push(numero * s);
            s++;
        }
        while (s <= 10);
        resultadoTablas.push(tabla);
        r++;
    } while (r <= numero);
    return resultadoTablas;
}
console.log("Tablas de multiplicar hasta el 5: " + JSON.stringify(tablasMultiplicar(5)));
console.log("----------");