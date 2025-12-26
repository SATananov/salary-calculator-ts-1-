// Интерфейс за дилър (запазва се в localStorage)
export interface Dealer {
    id: number;
    name: string;
    coefGeneral: number;   // Коефициент за общ оборот
    coefPersonal: number;  // Коефициент за собствен оборот
}

// Интерфейс за месечните данни на дилър
export interface DealerMonthlyData {
    dealerId: number;
    salary: number;           // Основна заплата
    personalTurnover: number; // Собствен оборот
    vouchers: number;         // Ваучери за храна
}

// Интерфейс за резултат от изчисление
export interface CalculationResult {
    name: string;
    month: string;
    year: number;
    salary: number;
    globalTurnover: number;
    personalTurnover: number;
    coefGeneral: number;
    coefPersonal: number;
    vouchers: number;
    bruto: number;
    bonus: number;
}

// Интерфейс за Excel експорт
export interface ExcelRow {
    'Месец': string;
    'Година': number;
    'Име': string;
    'Основна заплата': number;
    'Общ оборот': number;
    'Собствен оборот': number;
    'Коеф. общ': number;
    'Коеф. собствен': number;
    'Ваучери': number;
    'Бруто': number;
    'Бонус': number;
}
