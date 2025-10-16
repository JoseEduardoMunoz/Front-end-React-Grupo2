export interface Hero{
    id: number;
    name: string;
    owner: Owner;
}

//type Owner = 'DC' | 'Marvel';

export enum Owner{
    DC = 'DC',
    Marvel = 'Marvel'
}

export const heroes: Hero[] =  [
    {
        id: 1,
        name: 'Batman',
        owner: Owner.DC,
    },
    {
        id: 2,
        name: 'Spider-Man',
        owner: Owner.Marvel,
    },
    {
        id: 3,
        name: 'Superman',
        owner: Owner.DC,
    },
    {
        id: 4,
        name: 'Wolverine',
        owner: Owner.Marvel,
    },
    {
        id: 5,
        name: 'Flash',
        owner: Owner.DC,
    },
    {
        id: 6,
        name: 'Iron Man',
        owner: Owner.Marvel,
    },
    {
        id: 7,
        name: 'Green Lantern',
        owner: Owner.DC,
    }
];