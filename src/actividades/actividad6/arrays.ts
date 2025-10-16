console.log('\n\n--- Actividad 6: Arreglos ---\n\n');

//Crea un arreglo definiendo que es de tipo numérico. 
const myArray: number[] = [1, 2, 3, 4, 5];

//Imprime el array creado usando el FOR OF. 
for (const myNumber of myArray) {
    console.log(myNumber, 'algo de texto');
}

//Agregar datos al final del array usando el método PUSH.
myArray.push(6);
myArray.push(7);

//Imprime por consola el array.
console.log(myArray);

//Crea un nuevo array denominado myArray2 en donde almacenes una copia de los datos de myArray e imprime por consola para ver el resultado. 
// Cada una es un array que apunta a un diferente espacio de memoria.
const myArray2 = [...myArray];

console.log({myArray, myArray2});

//Agregar nuevos datos a myArray2 e imprime para observa los cambios. 
myArray2.push(8);
myArray2.push(9);
myArray2.push(10);

console.log({myArray, myArray2});

//Practica la declaración y tipado básico.
//1A) Dos formas equivalentes de tipar arreglos
const numbersA: number[] = [1, 2, 3]; //tipo de dato numerico
const numbersB: Array<number> = [4, 5, 6]; //tipo de dato array numerico

//1B) Arreglos de strings y mixtos con union (opcional):
const tags: string[] = ['frontend', 'typescript']; //tipo string
const mixed: Array<number | string> = [1, 'two', 3]; //tipo mixto

//Evita any: tipa siempre el arreglo
console.log(numbersA, numbersB, tags, mixed);

//Practica la creación de copias de un array inmutable. 
const base: ReadonlyArray<number> = [10, 20, 30];
//toSorted requiere target moderno; usa copia + sort para asegurar compatibilidad:
const sortedCopy = [...base].sort((a, b) => a - b); //copia ordenada
const addedCopy = [...base, 40]; //copia con nuevo elemento
const filteredCopy = base.filter(n => n > 15); //copia filtrada

//Imprime los resultados
console.log( 'base:', base, 'sortedCopy: ', sortedCopy, 'addedCopy: ', addedCopy, 'filtered: ', filteredCopy );
