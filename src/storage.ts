import { Dealer } from './types.js';

const STORAGE_KEY = 'salary_calculator_dealers';

// Зареждане на дилъри от localStorage
export function loadDealers(): Dealer[] {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
        return [];
    }
    
    try {
        return JSON.parse(data) as Dealer[];
    } catch (error) {
        console.error('Грешка при зареждане на данни:', error);
        return [];
    }
}

// Запазване на дилъри в localStorage
export function saveDealers(dealers: Dealer[]): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dealers));
    } catch (error) {
        console.error('Грешка при запазване на данни:', error);
    }
}

// Добавяне на дилър
export function addDealer(dealers: Dealer[], name: string, coefGeneral: number, coefPersonal: number): Dealer[] {
    const newDealer: Dealer = {
        id: Date.now(),
        name,
        coefGeneral,
        coefPersonal
    };
    
    const updatedDealers = [...dealers, newDealer];
    saveDealers(updatedDealers);
    return updatedDealers;
}

// Изтриване на дилър
export function removeDealer(dealers: Dealer[], id: number): Dealer[] {
    const updatedDealers = dealers.filter(d => d.id !== id);
    saveDealers(updatedDealers);
    return updatedDealers;
}

// Изчистване на всички дилъри
export function clearAllDealers(): void {
    localStorage.removeItem(STORAGE_KEY);
}
