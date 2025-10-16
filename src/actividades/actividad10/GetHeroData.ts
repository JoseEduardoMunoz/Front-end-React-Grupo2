import { heroes, Owner } from './heroes.data';
import type { Hero } from './heroes.data';

export const getHeroeByID = (id: number): Hero | undefined =>
    heroes.find(hero => hero.id === id);

export const getHeroeByOwner = (owner: Owner): Hero[] =>
    heroes.filter(hero => hero.owner === owner);