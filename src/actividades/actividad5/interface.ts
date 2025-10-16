console.log('--- Actividad 5 - Modelado de Interfaces ---');
export interface Student {
    readonly id: number;
    name: string;
    email?: string;
    progress: number;
}

export interface Course {
    readonly id: number;
    title: string;
    units: number;
}

const stdn1: Student = {
    id: 1,
    name: 'Juan Perez',
    progress: 85
    //role: 'admin' //Error: propiedad no existe
}

console.log(stdn1);

console.log('\n\n--- Inmutabilidad y coleccion legible ---\n\n');
//Modelado de interfaz Enrollment
export interface Enrollment {
    readonly studentId: number;
    courseId: number;
    status: 'active' | 'completed' | 'dropped';
}

const enroll: Enrollment = {
    studentId: 12,
    courseId: 2,
    status: 'active'
};

console.log(enroll);

console.log('\n\n--- Array de Objetos inmutables ---\n\n');
export const students: ReadonlyArray<Student> = [
    { id: 1, name: 'Ana', progress: 90 },
    { id: 2, name: 'Luis', progress: 75, email: 'luis2@gmail.com' },
    { id: 3, name: 'Maria', progress: 88 }
];

export const courses: ReadonlyArray<Course> = [
    { id: 1, title: 'JS Basics', units: 10 },
    { id: 2, title: 'TS Basics', units: 12 },
    { id: 3, title: 'React Basics', units: 15 }
];

console.log('--- Composicion: extends y segregacion de interfaces ---');
export interface WithTimestamps {
    readonly createdAt: Date;
    readonly updatedAt: Date;
}

export interface EnrollmentStudent extends Student, WithTimestamps {
    courseId: number;
}

const stdn2: EnrollmentStudent = {
    id: 2,
    name: 'Luis',
    progress: 75,
    courseId: 2,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2023-02-01')
};

console.log(stdn2);

console.log('\n\n--- Funciones puras que consumen interfaces ---\n\n');
export function formatStudent(s: Student): string {
    const p = Math.max(0, Math.min(100, s.progress));
    return `${s.name} - (${p}%)`;
}

console.log('--- Busqueda de un curso ---');
export function findCourseById(
    list: ReadonlyArray<Course>, id: number): Course | undefined {
    return list.find(c => c.id === id);
}

console.log('--- Horas totales de cursos ---');

export function computeWorkLoad(list: ReadonlyArray<Course>): number {
    return list.reduce((acc, c) => acc + c.units, 0);
}
//Fase 5 Contratos de resultados
// Maneja éxito/error de forma explícita y exhaustiva. 
export interface Success<T>{ok:true;data:T;}
export interface Failure{ok:false;error:string;}
export type Result<T> = Success<T> | Failure;

export function getStudent(id:String):Result<Student>{
    const found = students.find(s => s.id === Number(id));
    return found ? {ok:true,data:found} : {ok:false,error:'Student not found' };
}

const findStudent = getStudent('2');
console.log(findStudent);

export function renderResult<T>(r : Result<T>, onOk: (v:T) => string): string {
    switch(r.ok){
        case true: return onOk(r.data);
        case false: return `⚠ ${r.error}`;
        // Exhaustividad cubierta por el discriminante booleano `ok` 
    }
}

console.log(renderResult(findStudent, s => `Seleccionado: ${s.name} (${s.progress}%)`));

//Fase 6. Renderizado de lista
function renderList(title:string, items: ReadonlyArray<string>): string {
    return `
    <section class="card">
        <h2>${title}</h2>
        <ul>
            ${items.map(i => `<li>${i}</li>`).join('')}
        </ul>
    </section>
    `;
}

export function renderActivity5(): string {
    const listA = students.map(formatStudent);
    const workload = computeWorkLoad(courses);

    const studentBlock = renderList('Students', listA);
    const courseBlock = renderList('Courses', courses.map(c => `${c.title} - ${c.units}h`));

    const studentData =getStudent('2');
    const details = renderResult(studentData, v =>`Seleccionado: ${v.name} (${v.progress}%)`);

    return `
    <div>
        ${studentBlock}
        ${courseBlock}
        <section class="card">
            <p>${details}</p>
            <p>Total carga: ${workload}h</p>
        </section>
    </div>
    `;
}
