console.log('\n\n--- Actividad 7: Functions ---\n\n');

//Fase 1: Crear funciones y retornar.
function greet(name: string): string {
    return `Hola, ${name}!`;
}

const message = greet("Messi");

console.log(message);

//Fase 2: Funciones de flecha.
const greet2 = (name: string): string => {
    return `Hola, ${name}!`;
}

const message2 = greet2("Neymar");

console.log(message, message2);

function getUser(){
    return {
        uid: 'ABC123',
        username: 'elalumno'
    };
}

const user = getUser();
console.log(user);

const getUser2 = () => {
    return {
        uid: 'ABC123',
        username: 'elalumno'
    };
}

const user2 = getUser2();
console.log(user2);

//Fase 3: Return implícito.
const getStudent = () => ({
    uid: 'ABC567',
    name: 'Pancho Perez'
});

const student = getStudent();
console.log(student);

//Fase 4: JavaScript Callbacks 
const myNumber: number[] = [1,2,3,4,5];

myNumber.forEach(function(value){
    console.log({value});
});

myNumber.forEach((value) => {
    console.log({value});
});

//Fase 5: Parámetros: opcionales, por defecto, rest y “named params” 
function greet3(name: string, title?: string): string {
    return title ? `Hola, ${title} ${name}` : `Hola, ${name}`;
}

const message3 = greet3("Jose", "Ing.");
console.log(message3);

function padLeft(text: string, count: number = 2, char: string = ' '): string {
    return char.repeat(count) + text;
}

const message4 = padLeft("Hola", 5, '-');
console.log(message4);

function average(...values: number[]): number {
    return values.length ? values.reduce((a,b) => a + b, 0) / values.length : 0;
}

const message5 = average(...myNumber);
console.log(message5);

type FormatOpts = {
    upper?: boolean;
    trim?: boolean;
    prefix?: string;
};

function formatText(text: string, { upper = false, trim = true, prefix='' }:
    FormatOpts = {}): string {
    const cleaned = trim ? text.trim() : text;
    const core = upper ? cleaned.toUpperCase() : cleaned;
    return `${prefix}${core}`;
}

console.log(greet3('Ana'), greet3('Ana', 'Lic.'));
console.log(padLeft('TS', 3, '-'), average(10,20,30));
console.log(formatText('  Hola Mundo  ', { upper: true, prefix: '>' }));