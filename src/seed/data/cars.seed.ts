import { Car } from "../../cars/Interfaces/car.interface";
import { v4 as uuid } from 'uuid';

export const CARDS_SEED: Car[] = [
    {
        id: uuid(),
        brand: 'Toyota',
        model: 'Corolla',
    },
    {
        id: uuid(),
        brand: 'Honda',
        model: 'Civic',
    },
    {
        id: uuid(),
        brand: 'Jeep',
        model: 'Cherokee',
    }
]