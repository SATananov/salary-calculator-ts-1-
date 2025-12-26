const STORAGE_KEY = 'salary_calculator_dealers';
// Зареждане на дилъри от localStorage
export function loadDealers() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
        return [];
    }
    try {
        return JSON.parse(data);
    }
    catch (error) {
        console.error('Грешка при зареждане на данни:', error);
        return [];
    }
}
// Запазване на дилъри в localStorage
export function saveDealers(dealers) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(dealers));
    }
    catch (error) {
        console.error('Грешка при запазване на данни:', error);
    }
}
// Добавяне на дилър
export function addDealer(dealers, name, coefGeneral, coefPersonal) {
    const newDealer = {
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
export function removeDealer(dealers, id) {
    const updatedDealers = dealers.filter(d => d.id !== id);
    saveDealers(updatedDealers);
    return updatedDealers;
}
// Изчистване на всички дилъри
export function clearAllDealers() {
    localStorage.removeItem(STORAGE_KEY);
}
//# sourceMappingURL=storage.js.map