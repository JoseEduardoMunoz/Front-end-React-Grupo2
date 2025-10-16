console.log('\n\n ---- Objetos Literales ---- \n\n');

//Crear un objeto
const person = {
    firstName: 'Jose',
    lastName: 'Muñoz',
    age: 22,
}

//Acceder a las propiedades del objeto
console.log(person);
console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);

//Modificar las propiedades del objeto
person.firstName = 'Juan';
person.lastName = 'Perez';
person.age = 38;
console.log(person);

//Esto no se puede hacer, dara error:
/* person = {
    firstName: 'Ana',
    lastName: 'Gomez',
    age: 25,
} */

//Crear un objeto denominado student y que apunte al objeto person
const student = person;
console.log(person, student);

student.firstName = 'Maria';
student.lastName = 'Rodriguez';
student.age = 19;

console.log(person, student);

//Crear un objeto diferente a partir del objeto person, utilizando el operador spread ...
const teacher = {...person, address:{
    postalCode: 83106,
    city: 'Hermosillo',
    country: 'Mexico'
}};

teacher.firstName = 'Laura';
teacher.lastName = 'Lopez';
teacher.age = 30;
console.log(person, teacher);

//Crear un objeto denominado employee a partir de person y agregar una nueva propiedad
const employee = {...person, address:{
    postalCode: 83106,
    city: 'Hermosillo',
    country: 'Mexico'
}};
console.log(person, employee);

//Modificar datos de employee
employee.firstName = 'Pedro'
employee.lastName = 'Hernandez';
employee.age = 40;
employee.address.city = 'Guadalajara'
employee.address.postalCode = 44600;
console.log(person, employee);

//Crear un clon de un objeto - Clon Profundo (Deep Clone)
const otherPerson = structuredClone(person);
console.log(person, otherPerson);
