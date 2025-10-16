console.log('\n\n ---- Template String ---- \n\n');

const firstName = 'Jose';
const lastName = 'Muñoz';

console.log(firstName, lastName);

//Citas dentro de las cadenas
console.log('Jose \'es el nombre de alguien\'');

const texto = 'O\'NEAL es el apellido de alguien';
console.log(texto);

//Comillas invertidas o backticks
const fullName = `${firstName} ${lastName}`;
console.log(fullName);

//Cadenas multilíneas usando backticks
const template = `
    En este podemos agregar bloques de codigo, por ejemplo:

    El nombre completo es: ${firstName} ${lastName}

`;

console.log(template);

//Expresiones matematicas usando backticks
console.log(`5 + 6 = ${5 + 6}`);

//Otra prueba de sustitucion de experesiones
let price = 10;
let iva = 0.25;
let total = `Total = ${(price * (1 + iva)).toFixed(2)}`;
console.log(total);

//Ejemplo: Generar una plantilla HTML usando las comillas invertidas o backticks
let header = "Template String";
let html_template = `<h2> ${header} </h2>`;

console.log(html_template);

//Ejemplo 2: Generando plantilla HTML
let tags = ["Template String", "JavaScript", "ES6"];

for(const tag of tags){
html_template = `<i>${tag}</i>`;
};

console.log(html_template);

//Prueba de w3schools
let text =
`The quick
brown fox
jumps over
the lazy dog`;
console.log(text);