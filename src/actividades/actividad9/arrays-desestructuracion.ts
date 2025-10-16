console.log('\n\n--- Actividad 9: Arrays-Desestructuracion ---\n\n');

//Fase 1: Bases de la desestructuración. 
const characterNames = ['Leonel Messi', 'Cristiano Ronaldo', 'Neymar Jr'];

const [data1, data2, data3] = characterNames;
console.log({data1, data2, data3});

const [, , neimar] = characterNames;
console.log({neimar});

//Fase 2. Crear una función que retorne un arrays. 
const returnArrayFn = () => {
    return ['ABC', 123] as const;
};

const[letters, numbers] = returnArrayFn();
console.log(letters, numbers);

//Fase 3. Tarea: Implementar useState. 
function useState(initial: string): readonly [string, (value: string) => void] {
    const setState = (value: string) => {
        console.log(value);
    };
    return [initial, setState] as const;
}
//Ejemplo de uso:
const [name, setName] = useState('Roberto Carlos');
console.log(name); //Roberto Carlos
setName('Ronaldiño Gaucho'); //Imprime "Ronaldiño Gaucho"



