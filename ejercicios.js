// 🚀 EJERCICIOS TIPO ENTREVISTA(Mercado Libre / Big Tech LATAM)

// Voy a dividirlos por categorías: strings, arrays, búsquedas, recursión, mapas, lógica pura, y algunos de sistemas que también preguntan.

// 🟦 1. STRINGS(Muy comunes)
// 1) Dado un string, devolver true si es palíndromo.

//     Ej: "neuquen" → true", "casa" → false"

// 2) Contar cuántas veces aparece cada caracter en un string.

//     Salida: un diccionario / objeto { a: 3, b: 1 }

// 3) Determinar si dos palabras son anagramas.

//     Ej: "roma" y "amor" → true

// 4) Invertir un string sin usar reverse()
// 5) Convertir “hola mundo” en “Hola Mundo” (capitalizar palabras)
// 🟩 2. ARRAYS(muy típicos para ML)
// 6) Encontrar el número más grande en un array.

// Sin usar Math.max.

// 7) Ordenar un array manualmente(implementá bubble sort o selection sort).
// 8) Eliminar duplicados de un array sin usar Set.
// 9) Rotar un array n posiciones.

//     Ej: [1, 2, 3, 4, 5] rotar 2 →[4, 5, 1, 2, 3]

// 10) Merge de dos arrays ordenados en uno solo también ordenado.

// (Súper común)

// 🔶 3. HASH MAPS / DICTIONARIES(muy usados en entrevistas)
// 11) Devolver el primer carácter NO repetido de un string.

//     Ej: "abacddbec" → "e"

// 12) ¿Hay dos números en el array que sumen un target ? (Two Sum)

// Ej: [2, 7, 11, 15], target 9 → true

// 13) Contar palabras repetidas en una oración.
// 14) Validar si en una cadena de brackets todos están correctamente balanceados.

//     Ej: "([]{})" → ok
// "([)" → mal

// 🟥 4. LÓGICA - JUEGOS MENTALES

// Estos los hacen MUCHO en Mercado Libre.

// 15) FizzBuzz(clásico real).

//     Del 1 al 100, imprimir:

// “Fizz” si divisible por 3

// “Buzz” si divisible por 5

// “FizzBuzz” si por ambos

// El número si no cumple

// 16) Encontrá el único número que NO está repetido.

//     Ej: [4, 1, 2, 1, 4] → 2

// 17) Encontrá el elemento que aparece más veces(moda)
// 18) Dado un vector con 0 y 1, obtener la secuencia de 1s más larga.

//     Ej: [1, 1, 0, 1, 1, 1, 0, 1] → 3

// 19) Determinar si un número es primo.
// 20) Encontrar todos los pares(x, y) donde x + y = target usando O(n)

//     (no doble for)

// 🟪 5. RECURSIÓN(a veces la piden)
// 21) Sumar todos los elementos de un array recursivamente.
// 22) Calcular factorial recursivo.
// 23) Fibonacci recursivo(y luego optimizarlo con memoization).
// 24) Árbol recursivo: cantidad total de nodos.
// 🟧 6. DISEÑO DE SISTEMAS(nivel Jr ML)

// Siempre tiran alguna pregunta conceptual:

// 25) Diseñá un sistema de carrito de compras.

//     Explicá:

// entidades

// endpoints

// flujo de pago

// lógica de stock

// 26) Diseñá un sistema de notificaciones tipo WhatsApp / ML.
// 27) Diseñá una API de login con roles(cliente / admin).

// (Justo lo que estás haciendo en tu proyecto.)

// 🟨 7. SQL / CONSULTAS TÍPICAS
// 28) Obtener los 5 productos más vendidos.
// 29) Contar cuántos usuarios hicieron al menos una compra.
// 30) Obtener el promedio de compras por usuario.
// 31) Detectar productos sin stock.
// 🤖 8. ALGORITMOS QUE TE AN PREGUNTAR EN ML(reales)
// 32) Encontrar el índice del pico(peak Index in Mountain Array).
// 33) Determinar si existe un subarray consecutivo cuya suma es igual al target.
// 34) Dado un array, devolvé la cantidad mínima de movimientos para dejarlo ordenado.
// 35) Validar si un string es una subcadena de otro.
// 36) Merge intervals

// Ej: unir[1, 3] y[2, 6] →[1, 6].