// import empresas from "./data.js";

// function acabanEnA(words) {
//     return words.every(word => word.endsWith("a"));
// }
// console.log(acabanEnA(["casa", "mesa", "silla"])); // true
// console.log(acabanEnA(["casa", "perro", "silla"])); // false

// const palabras = ["hola", "mundo", "javascript"];

// palabras.forEach(palabra => console.log(palabra));


// function sortAbsoluteNumbers(numbers) {

//     let resultado = numbers.map(e => Math.abs(e))
//     console.log(resultado.sort((a, b) => a - b));


// }
// let ejemplo = [5, -10, -2, -25, -7]

// sortAbsoluteNumbers(ejemplo)

// function buscaPalabras(words, word) {

//     const indice = words.indexOf(word); // ya que se sabe que la palabra existe

//     // 2. Filtrar las palabras cuyo largo sea mayor que el índice
//     const resultado = words.filter(palabra => palabra.length > indice);

//     return resultado;
// }

// const palabra = "capybara"

// const palabras = ["palabra", "avion", "helicóptero", "pato", "capybara"]
// buscaPalabras(palabras, palabra)

// const palabras = ["uno", "dos", "tres", "cuatro"];

// const resultado = palabras.reduce((acumulador, palabra, indice) => {
//     console.log(`Índice: ${indice}, Palabra: ${palabra}, Acumulador: ${acumulador}`);
//     return acumulador + palabra.length;
// }, 0);

// console.log("Resultado final:", resultado);

// const prueba = document.querySelector(".prueba");

// const parrafo = ["F", "e", "r", "n", "a", "n", "d", "e", "z"];

// const AddHtml = (etiqueta, text) => {
//     etiqueta.innerHTML += text;
//     etiqueta.classList.add("letter");
// }

// const AddLetter = (list, etiqueta) => {
//     for (let i = 0; i < list.length; i++) {
//         console.log(list[i]);
//         AddHtml(etiqueta, list[i]);

//     }
// }

// AddLetter(parrafo, prueba);

// const prueba = document.querySelector(".prueba");
// const parrafo = ["F", "e", "r", "n", "a", "n", "d", "e", "z", " ", "J", "u", "a", "n"];

// const AddHtml = (etiqueta, text, index) => {
//     const span = document.createElement("span");
//     span.textContent = text;
//     span.classList.add("letter");
//     span.style.animationDelay = `${(index + 1) * 0.1}s`;
//     etiqueta.appendChild(span);
// };

// const AddLetter = (list, etiqueta) => {
//     for (let i = 0; i < list.length; i++) {
//         AddHtml(etiqueta, list[i], i);
//     }
// };

// AddLetter(parrafo, prueba);



// //! *****************************************************************************************
// //? *****************************************************************************************
// //*                                      PRIMES NUMBERS 
// //? *****************************************************************************************
// //! *****************************************************************************************

// const isPrime = (n) => {
//     if (n <= 1) return false;
//     if (n === 2) return true;
//     if (n % 2 === 0) return false;

//     if (n <= 1) return false;
//     for (let i = 2; i <= Math.sqrt(n); i++) {
//         if (n % i === 0) return false;
//     }
//     return true;
// };

// // console.log(isPrime(37)); // true
// // console.log(isPrime(36)); // false

// const findPrimeNumbers = (primeNumbers) => {
//     if (n <= 1) return false;
//     if (n === 2) return true;
//     if (n % 2 === 0) return false;

//     let isPrime = false;
//     if (primeNumbers > 1) {
//         isPrime = true;
//         for (let i = 2; i < primeNumbers; i++) {
//             let resto = primeNumbers % i
//             if (resto == 0) {
//                 isPrime = false;
//                 break
//             }
//         }
//     }
//     return isPrime;

// }

// const showListPrimeNumbers = (number) => {
//     let primesNumbers = []

//     for (let i = 0; i < number; i++) {
//         let result = findPrimeNumbers(i)
//         if (result == true) {
//             primesNumbers.push(i)
//         }
//     }
//     return primesNumbers;
// }

// const showResult = (result) => {
//     console.log(result)
// }

// // showResult(findPrimeNumbers(5));
// // showResult(showListPrimeNumbers(100));

// //! *****************************************************************************************
// //? *****************************************************************************************
// //*                                      PALINDROME
// //? *****************************************************************************************
// //! *****************************************************************************************


// const IsPalindrome = (word) => {
//     let invertedWord = ""
//     let largo = (word).length;
//     for (let i = 0; i < (word).length; i++) {
//         largo--;
//         console.log(word[largo])
//         invertedWord += word[largo]

//     }

//     if (word == invertedWord) {
//         return true;
//     }
//     return false;
// }

// // console.log(IsPalindrome("oso"))




// const IsPalindromeEfficientForm = (word) => {
//     let largo = (word).length;
//     let normalWord = 0;
//     let invertedWord = largo - 1;
//     while (normalWord < invertedWord) {
//         if (word[normalWord] != word[invertedWord]) {
//             return false;

//         }
//         normalWord++;
//         invertedWord--;
//     }
//     return true;

// }
// // console.log(IsPalindromeEfficientForm("awa"))

// //! *****************************************************************************************
// //? *****************************************************************************************
// //*                                      DELETE DUPLICATE IN ARRAY
// //? *****************************************************************************************
// //! *****************************************************************************************


// const deleteDuplicateInArray = (array) => {
//     // console.log("elemento repetido")
//     const newList = [];

//     for (var i = 0; i < array.length; i++) {
//         if (!newList.includes(array[i])) {
//             newList.push(array[i]);
//         }
//     }
//     return newList
// }

// const deleteDuplicateInArrayAloneFor = (array) => {
//     const newList = [];

//     for (var i = 0; i < array.length; i++) {
//         let flag = false;
//         for (var p = 0; p < newList.length; p++) {
//             if (array[i] == newList[p]) {
//                 newList.push(array[i])
//                 flag = true;
//                 break;
//             }
//         }
//         return flag;

//     }
//     return newList
// }
// const numbersList = [1, 2, 2, 3, 4, 4, 5];

// // console.log(deleteDuplicateInArray(numbersList))

// //! *****************************************************************************************
// //? *****************************************************************************************
// //*                                      Add digits from a string
// //? *****************************************************************************************
// //! *****************************************************************************************

// const transFormStringToNumber = (string) => {

//     const stringSeparados = string.split("");
//     const numbers = stringSeparados.map(s => parseInt(s))
//         .filter(num => !isNaN(num));
//     return numbers;
// }

// // transFormStringToNumber("1586")

// const addDigits = (listNumbers) => {
//     let result = 0;
//     for (var i = 0; i < listNumbers.length; i++) {
//         result += listNumbers[i];
//     }
//     return result
// }
// console.log(addDigits(transFormStringToNumber("2349j")))


// Nivel 1: Básico
// Crea un array con 5 nombres y muestra el primero y el último.
// Agrega un nuevo elemento al final de un array usando .push().
// Elimina el último elemento de un array usando .pop().
// Cuenta cuántos elementos tiene un array con .length.
// Recorre un array de números con un for y muestra cada elemento.

// ejercicio 1
const lista = ["sergio", "ana", "juan", "pepe", "maria", "josefa"];

// const largo = lista.length

// ! 1  Crea un array con 5 nombres y muestra el primero y el último.
// console.log(lista[0])
// console.log(lista[largo-1])

// for (let i in lista) {
//     if (i == 0 || i == largo - 1) {
//         console.log(lista[i])
//     }
// }

// lista.forEach((e, i) => {
//     if (i == 0 || i === lista.length - 1) {
//         console.log(e)
//     }
// });

//! 2  Agrega un nuevo elemento al final de un array usando .push().

// lista.push("pokemon")
// console.log(lista)
//! 3 Elimina el último elemento de un array usando .pop().

// console.log(lista)
// lista.pop()

//! 4 Cuenta cuántos elementos tiene un array con .length.

// console.log(lista.length);

//! 5 Recorre un array de números con un for y muestra cada elemento.

// for (let i = 0; i < lista.length; i++) {
//     console.log(lista[i])
// }
// ! arbolito
// for (let i = 0; i < 5; i++) {
//     let linea = "";

//     // Agregar espacios
//     for (let b = 0; b < 5 - i - 1; b++) {
//         linea += "  ";  // dos espacios para alinear mejor
//     }

//     // Agregar asteriscos
//     for (let c = 0; c < 2 * i + 1; c++) {
//         linea += "* ";
//     }

//     console.log(linea);
// }


//? Nivel 2: Intermedio
//? Crea un array de números y calcula la suma de todos sus elementos.
//? Encuentra el número más grande en un array.
//? Crea un nuevo array con solo los números pares de otro array.
//? Invierte el orden de un array sin usar .reverse().
//? Verifica si un número específico está dentro de un array.


//! Crea un array de números y calcula la suma de todos sus elementos.
let listaNumeros = [13, 24, 63, 47, 59, 63, 75, 389, 25, 18, 64, 632]

// let suma = 0;
// for (let i = 0; i < listaNumeros.length; i++) {
//     suma += listaNumeros[i]
// }
// console.log(suma)

// for (const numeros of listaNumeros) {
//     suma += numeros;
//}

// for (let i in listaNumeros) {
//     suma += listaNumeros[i]
// }
// console.log(suma)

// ! Encuentra el número más grande en un array.
// let masGrande = 0;
// for (const numero of listaNumeros) {
//     if (masGrande < numero) {
//         masGrande = numero
//     }
// }
// console.log(masGrande)

// let numero = listaNumeros.sort((a, b) => a - b).reverse()
// console.log(numero[0])

// ! Crea un nuevo array con solo los números pares de otro array.

// let nuevoArray = []
// for (const numero of listaNumeros) {
//     if (numero % 2 == 0) {
//         nuevoArray.push(numero)
//     }
// }
// console.log(nuevoArray)

//! Invierte el orden de un array sin usar .reverse().

const nuevoArray = [];
let larg = listaNumeros.length;

// for (let i = 0; i < listaNumeros.length; i++) {
//     nuevoArray.push(listaNumeros[larg - 1]);
//     larg = larg - 1;
// }

// console.log(nuevoArray)
// console.log(listaNumeros)


// for (let i = larg - 1; i >= 0; i--) {
//     nuevoArray.push(listaNumeros[i])
// }
// console.log(nuevoArray)
// console.log(listaNumeros)

// console.log(listaNumeros)
// const incluye = listaNumeros.includes(24, 1)
// console.log(incluye)




// !Nivel 3: Avanzado
// Crea un array de palabras y arma una sola cadena de texto con todas ellas separadas por espacios.
// Dado un array de números, genera un nuevo array con el cuadrado de cada número.
// Dado un array con números repetidos, crea otro array con los valores únicos (sin repeticiones).
// Cuenta cuántas veces aparece un valor específico en un array.
// Ordena un array de números de menor a mayor sin usar .sort().

// const palabras = ["hola", "dos", "diez"]
// const palabras = "palljkfajld"
// const cortamos = palabras.split("")
// console.log(cortamos)

//! ejercicios con map
// Usa .forEach() para mostrar cada elemento de un array de números.
// Usa .map() para crear un nuevo array con cada número multiplicado por 2.
// Usa .filter() para obtener los números pares de un array.
// Usa .includes() para verificar si un valor específico está en un array.
// Usa .join() para convertir un array de palabras en una sola cadena separada por guiones.


// listaNumeros.forEach(element => {
//     console.log(element)
// });


const chiquita = [1, 2, 3, 6, 8];
// console.log(chiquita.map((n, i) => console.log(n, i))
// )

//! Usa .filter() para obtener los números pares de un array.

// console.log(chiquita.filter(v => v % 2 == 0))

// console.log(chiquita.includes(5))


//! Usa .join() para convertir un array de palabras en una sola cadena separada por guiones.

// const arrayPalabras = ["palabras", "join"];
// let palbras = arrayPalabras.join("-")
// console.log(palbras)


// Nivel 2: Intermedio
// Usa .find() para obtener el primer número mayor a 10 en un array.
// Usa .some() para verificar si al menos un número es negativo.
// Usa .every() para comprobar si todos los números son positivos.
// Usa .reduce() para calcular la suma de todos los números en un array.
// Usa .sort() para ordenar un array de números de menor a mayor.

// console.log(listaNumeros)
// console.log(listaNumeros.find(v => v > 10))

// console.log(listaNumeros.some(n => n < 0))
// ??
// ?
// :
//! Usa .every() para comprobar si todos los números son positivos.
// console.log(listaNumeros.every(n => n > 0))
// (chiquita.reduce((acumulador, valorActual, indice) => { console.log(indice) }, 0));
// (chiquita.reduce((acumulador, valorActual, indice, nuevoArray) => {
//     console.log(indice)
// }, 0)
// );

// (chiquita.reduce((acumulador, valorActual, indice, nuevoArray) =>
// { console.log(indice) }, 0));


// !Usa .sort() para ordenar un array de números de menor a mayor.
// const menorMayor = listaNumeros.sort((a, b) => a - b)
// const MayorMenor = chiquita.sort((a, b) => b - a)
// // Mayor a menor
// console.log(menorMayor)
// console.log(MayorMenor)


// ?Nivel 3: Avanzado
// ?Usa .map() para transformar un array de strings en un array con la cantidad de letras de cada palabra.
// ?Usa .filter() para obtener todos los objetos de un array que tengan una propiedad edad mayor a 18.
// ?Usa .reduce() para contar cuántas veces aparece cada número en un array.
// ?Usa .flat() para "aplanar" un array de arrays en uno solo.
// ?Usa .slice() y .splice() para clonar un array y eliminar elementos específicos.

// !Usa .map() para transformar un array de strings en un array con la cantidad de letras de cada palabra.

const plabrasNivel3 = ["HELP", "BANANA", "PIÑA", "SCUIRTUTLE"]

// const result = plabrasNivel3.map((e, i, a) => (e.length))
// console.log(result)

// !Usa .filter() para obtener todos los objetos de un array que tengan una propiedad edad mayor a 18.



// const mayorDeEdad = listaNumeros.filter(v => v > 18)
// console.log("mayor a 18", mayorDeEdad)

// const rsp = listaNumeros.filter(v => { return v > 18 })
// console.log(rsp)

// const rsp = listaNumeros.filter(v => v > 18)
// const rsp = listaNumeros.filter((v, i, a) => v > 18)
// const rsp = listaNumeros.filter((v, i, a) => { return v > 18 })

// console.log(rsp)



// !Usa .reduce() para contar cuántas veces aparece cada número en un array.

// const rsp = listaNumeros.reduce((d, v, i, ac) => {
//     d[v] = (d[v] || 0) + 1
//     return d
// }, {})

// console.log(rsp)


// array.reduce((acumulador, valorActual, índice, arrayCompleto) => {
//     // lógica
//     return nuevoAcumulador;
// }, valorInicial)


// const rsp = listaNumeros.reduce((contador, numero) => {
//     // Si el número ya existe en el objeto, suma 1
//     // Si no existe, inicialízalo en 1
//     contador[numero] = (contador[numero] || 0) + 1;

//     return contador; // ¡Importante retornar el acumulador!
// }, {}); // Iniciamos con un objeto vacío/ diccionario al contador

// console.log(rsp);

// const contador = {};

// for (let i = 0; i < listaNumeros.length; i++) {
//     const numero = listaNumeros[i];

//     // Si el número ya existe, suma 1; si no, inicializa en 1
//     // contador[numero] = (contador[numero] || 0) + 1;
//     // console.log(contador[numero])

//     // aca se suma una vez creado el diccionario
//     if (contador[numero]) {
//         contador[numero]++;
//     }// las demas van a entrar al if
//     else {
//         //aca se intancia la clave valor clave igual a numero llave igual a numero
//         contador[numero] = 1
//     };
// }

// const palabra = "hello"

// const zigzag = (palabra, numero) => {
//     let nuevaPalabra = "";
//     let vueltas = numero;

// }

// zigzag(palabra, 2)

// import { empresas } from "./data.js";

// // console.log(empresas)

// const traer = async () => {
//     const data = await fetch("./data.json")
//     const empresas = await data.json()
//     // console.log(empresas)
//     return empresas;
// }



// const ejercicios = async () => {
//     const empresa = await traer()
//     const lista = (empresa.empresas)
//     const a = lista.map(e => e.nombre)
//     console.log(a)
// }
// console.log()
// ejercicios()

// 🟦 1. STRINGS (Muy comunes)
// 1) Dado un string, devolver true si es palíndromo.

// const palindromo = (string) => {
//     if (!string) return false

//     let contador = string.length - 1
//     let largo = (string.length - 1) / 2
//     let palindomo = true;
//     for (let i = 0; i < string.length; i++) {
//         if (string[i] === string[contador]) {
//             if (largo == i) {
//                 return palindomo
//             }
//             contador--;
//         }
//     }
//     return false;

// }
// console.log(palindromo("neuquen"))

// const esPalindromo = (cadena) => {
//     if (!cadena) return false;

//     let inicio = 0;
//     let fin = cadena.length - 1;

//     while (inicio < fin) {
//         if (cadena[inicio] !== cadena[fin]) {
//             return false;
//         }
//         inicio++;
//         fin--;
//     }
//     return true;
// };



// function palindromo(palabra) {
//     if (!palabra) return false
//     let inicio = 0
//     let fin = palabra.length - 1

//     while (inicio < palabra.length / 2) {
//         if (palabra[inicio] != palabra[fin]) return false;
//         inicio++;
//         fin--;
//     }
//     return true
// }
// console.log(palindromo("neuquen"))





// Ej: "neuquen" → true", "casa" → false"

// 2) Contar cuántas veces aparece cada caracter en un string. 19:30
// Salida: un diccionario/objeto { a: 3, b:1 }

// function contadorDeCaracteres(palabra) {
//     const contador = {};

//     for (let i = 0; i < palabra.length; i++) {
//         const char = palabra[i];

//         if (contador[char]) {
//             contador[char]++;   // si existe, sumo 1
//         } else {
//             contador[char] = 1; // si no existe, lo creo
//         }
//     }

//     return contador;
// }

// console.log(contadorDeCaracteres("aabac"));


// 3) Determinar si dos palabras son anagramas.

// Ej: "roma" y "amor" → true



// function anagramas(a, b) {
//     if (a.length !== b.length) return false

//     let primeraPalabra = {}
//     let segundaPalabra = {}

//     for (let i = 0; i < a.length; i++) {
//         if (primeraPalabra[a[i]]) {
//             primeraPalabra++
//         }
//         else {
//             primeraPalabra = 1
//         }
//     }

//     for (let i = 0; i < b; i++) {
//         if (segundaPalabra[a[i]]) {
//             segundaPalabra++
//         }
//         else {
//             segundaPalabra = 1
//         }
//     }

//     // Comparar ambos diccionarios
//     for (const letra in primeraPalabra) {
//         if (primeraPalabra[letra] !== segundaPalabra[letra]) {
//             return false;
//         }
//     }

//     return true;

// }

// anagramas("roma", "amor")



// 4) Invertir un string sin usar reverse()

function invertir(palabra) {
    let largo = palabra.length - 1
    let palabraRevertida = "";
    while (0 <= largo) {
        palabraRevertida += palabra[largo]
        largo--;
    }
    return palabraRevertida;
}
// function invertir(palabra) {
//     const revertida = palabra.split("").reverse().join("")
//     return revertida
// }
// console.log(invertir("hola"))

// 5) Convertir “hola mundo” en “Hola Mundo” (capitalizar palabras)

// function capitalizar(palabras) {
//     const palabrasSeparadas = palabras.split(" ");

//     const resultado = palabrasSeparadas.map(p => {
//         return p.charAt(0).toUpperCase() + p.slice(1);
//     });
//     console.log(resultado)
//     return resultado.join(" ");
// }

// console.log(capitalizar("hola mundo")); // Hola Mundo

// 🟩 2. ARRAYS (muy típicos para ML)
// 6) Encontrar el número más grande en un array.

// Sin usar Math.max.

// 7) Ordenar un array manualmente (implementá bubble sort o selection sort).
// 8) Eliminar duplicados de un array sin usar Set.
// 9) Rotar un array n posiciones.

// Ej: [1,2,3,4,5] rotar 2 → [4,5,1,2,3]

// 10) Merge de dos arrays ordenados en uno solo también ordenado.

// (Súper común)

// 6) Encontrar el número más grande en un array.

// Sin usar Math.max.


// let ListanumeroMasGrande = ["1", "3", "5", "8", "7", "9"]

// const encontrarAlMasGrande = () => {

//     const listaNumeros = ListanumeroMasGrande.map((stringDeNumeros, i, a) => {
//         a.push(parseInt(stringDeNumeros))
//     })
//     let NumeroMasGrande = null
//     for (const element of listaNumeros) {
//         if (NumeroMasGrande === null || element > NumeroMasGrande) {
//             NumeroMasGrande = element
//         }
//     }
//     return NumeroMasGrande

// }


// let listaNumeroMasGrande = ["1", "3", "5", "8", "7", "9"];

// const encontrarAlMasGrande = () => {
//     let max = Number(listaNumeroMasGrande[0]);

//     for (let i = 1; i < listaNumeroMasGrande.length; i++) {
//         const num = Number(listaNumeroMasGrande[i]);
//         if (num > max) {
//             max = num;
//         }
//     }

//     return max;
// };

// console.log(encontrarAlMasGrande()); // 9






// 7) Ordenar un array manualmente (implementá bubble sort o selection sort).
// function bubbleSort(array) {
//     let n = array.length;

//     for (let i = 0; i < n - 1; i++) {
//         for (let j = 0; j < n - i - 1; j++) {
//             if (array[j] > array[j + 1]) {
//                 // swap
//                 let temp = array[j];
//                 array[j] = array[j + 1];
//                 array[j + 1] = temp;
//             }
//         }
//     }
//     return array;
// }

// const listaDesordenada = [1, 8, 4, 6, 34, 8, 56, 2];
// console.log(bubbleSort([...listaDesordenada]));


// 8) Eliminar duplicados de un array sin usar Set.
const listaDesordenada = [1, 8, 4, 6, 34, 8, 56, 2, 8];

const eliminarDuplicados = () => {
    let listaSinDuplicados = [listaDesordenada[0]]
    for (let i = 0; i < listaDesordenada.length; i++) {
        for (let indice = i; indice < listaDesordenada.length; indice++) {
            
        }
    }
}



// 9) Rotar un array n posiciones.

// Ej: [1,2,3,4,5] rotar 2 → [4,5,1,2,3]

// 10) Merge de dos arrays ordenados en uno solo también ordenado.






