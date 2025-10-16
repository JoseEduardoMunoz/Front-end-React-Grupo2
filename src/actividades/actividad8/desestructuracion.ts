console.log('\n\n--- Actividad 8: Desestructuracion ---\n\n');

//Fase 1: Bases de la desestructuración. 
const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman'
};

const { name, age, key } = person;
console.log({name, age, key});
console.log(name, age, key);

const { name: nameHero, age: ageHero, key: keyHero } = person;
console.log({nameHero, ageHero, keyHero});

//Fase 2. Trabajar con funciones, objetos, interfaces y desestructuración
interface Hero {
    name: string;
    age: number;
    key: string;
    rank?: number;
}

const useContext = (hero: Hero) => {
    const { name, age, key, rank } = hero;
    return {
        keyName: key,
        user: {
            name: name,
            age: age,
        },
        rank: rank
    }
}

const context = useContext(person);
console.log(context);

const { keyName, user, rank } = useContext(person);
console.log({keyName, user, rank});

const { name: nameH, age: ageH } = user;
console.log({ keyName, nameH, ageH, rank });
