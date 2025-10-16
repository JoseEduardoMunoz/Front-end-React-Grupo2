/* Fase 1. Declaración básica de un objeto. 
3. Crea un objeto denominado alumno con las propiedades nombre, edad, activo, carrera. (Cambiar 
nombre de objeto y propiedad al idioma inglés). */
console.log('\n\n--- Crear un objeto ---\n\n\n');

const student: any = {
    name: 'Jose',
    age: 22,
    active: true,
    major: 'Software Engineering'
};

console.log('student', student);
/* Nota: declara todo el objeto en idioma inglés respetando las buenas prácticas de la programación. */

/* Fase 2. Acceder, actualizar y tratar propiedades inexistentes en un objeto.  */
console.log('\n\n--- Acceso, actualizacion y propiedades inexistentes ---\n\n\n');

//Acceso
console.log(student.name);      //dot access
console.log(student['major']);  //bracket access

//Modificacion
student.age = 23;               //update
student.semester = 3;           //add new property

//Tratar con propiedades inexistentes
console.log(student.notExists); //undefined

//Encadenamiento opcional + nullish coalescing (opcional)
console.log(student.tutor?.name ?? 'No tutor');

/* Fase 3. Implementar Métodos y usar this en un objeto.  */
console.log('\n\n--- Métodos y this ---\n\n\n');

const course = {
    title: 'JS/TS Basics',
    enrolled: 25,
    add(n: number) { this.enrolled += n; },
    summary() { return `${this.title} (${this.enrolled} enrolled)`; }
};
course.add(5);
console.log(course.summary());
//Nota: Evita arrow functions para métodos con this (por ahora). 

//Fase 4. Implementar atajos y propiedades computadas.
console.log('\n\n--- Atajos y propiedades computadas ---\n\n\n');

const name = 'Jose';
const group = 'IS-301';

//shorthand
const profile = { name, group };
console.log(profile);

//Propiedad computada
const fieldKey = 'average';
const record = { [fieldKey]: 89, status: 'regular' }; //observa el comportamiento de fieldKey
console.log(record);

//Fase 5. Realizar copias superficiales y fusión de objetos.
console.log('\n\n--- Copias superficiales y fusión (spread) ---\n\n\n');

const base = { x: 1, nested: { z: 2 }};

//copias superficiales
const preferences = { theme: 'dark' };
const user = { id: 7, name: 'Jose' };
const userProfile = { ...user, ...preferences }; //fusion de user y preferences
const shallowCopy = { ...base };
console.log('userProfile', userProfile);

//Warning: copia superficial -> referencias compartidas
shallowCopy.nested.z = 100;
console.log(base.nested.z); //100

//Fase 6. Utilizar arreglos de objetos + render en DOM. 
console.log('\n\n--- Arreglos de objetos + render en DOM ---\n\n\n');

//Crear un arreglo de objetos
const students = [
    { name: 'Ana', progress: 85, topic: 'Objects' },
    {name: 'Luis', progress: 72, topic: 'Destructuring' },
    {name: 'Maria', progress: 90, topic: 'Spread' },
];

//Render en DOM del objeto students
const listHTML = `
    <section>
        <h2>Students</h2>
        <ul>
            ${students.map( s => `<li>${s.name} - (${s.topic}%) - ${s.progress}%)</li>`).join('')}
        </ul>
    </section>
`;

//Export para la opcion modular
export function renderListHTML() {
    return listHTML;
}
//Nota: Recuerda en el main.ts importar el templete creado.

//Fase 7. Implementar desestructuración con valores por defecto
console.log('\n\n--- Desestructuración con valores por defecto ---\n\n\n');

const config: { port: number; mode: string; host?: string } = { port: 5173, mode: 'dev' };

//Desestructuración de config
const { port, mode } = config;
const host = config.host || 'localhost'; //valor por defecto
console.log(`Server: http://${host}:${port} | mode: ${mode}`);

//Fase 8. Aprende sobre JSON: serializar y recuperar
console.log('\n\n--- JSON: serializar y recuperar ---\n\n\n');

//Convertir un String a JSON
const jsonText = JSON.stringify(students);
console.log('JSON:', jsonText);

//Recuperar objeto - convierte de string a objeto
const studentsParsed = JSON.parse(jsonText);
console.log('Parsed:', studentsParsed);

/* Preguntas de reflexión por fase

Fase 1 – Declaración básica
1. ¿Qué ventaja tiene representar a student como objeto en lugar de variables sueltas?
Permite agrupar y organizar datos relacionados bajo una sola entidad, facilitando su manejo, acceso y escalabilidad.

Fase 2 – Acceso, actualización y propiedades inexistentes
2. ¿Cuándo prefieres dot access (student.name) frente a bracket access (student['name']) y por qué?
Prefiero dot access cuando el nombre de la propiedad es fijo y válido como identificador; bracket access es útil p
ara propiedades dinámicas o con caracteres especiales.

3. ¿Qué riesgos ves en agregar propiedades en caliente (p. ej., student.semester = 3) durante la ejecución?
Puede generar inconsistencias, dificultar el mantenimiento y provocar errores si el objeto se usa en otros contextos que no esperan esa propiedad.

Fase 3 – Métodos y this
4. ¿Por qué no usar => (arrow function) en métodos que dependen de this? Explica el problema típico.
Las arrow functions no tienen su propio this, por lo que dentro de un método, this no apunta al objeto sino al contexto externo, 
causando errores de referencia.

Fase 4 – Shorthand y propiedades computadas
5. ¿En qué escenarios una propiedad computada ([fieldKey]) aporta claridad en vez de “magia oculta”?
Cuando el nombre de la propiedad depende de una variable o parámetro, como en estructuras dinámicas o mapeos, aporta flexibilidad y claridad.

Fase 5 – Spread (copias superficiales) y fusión
6. ¿En qué orden debe hacerse la fusión ({ ...a, ...b }) para respetar la prioridad de campos y por qué?
El último objeto (...b) sobrescribe los campos anteriores; así, el orden determina qué valores prevalecen en el resultado final.

Fase 6 – Arreglos de objetos + render en DOM
7. ¿Qué riesgo de seguridad introduces al interpolar HTML con template strings? Menciona un ejemplo y una mitigación.
Riesgo de XSS (inyección de código malicioso) si interpolas datos no sanitizados; por ejemplo, si un nombre contiene <script>.
Mitigación: Escapa o sanitiza los datos antes de insertarlos en el HTML. */