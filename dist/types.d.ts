export interface Dealer {
    id: number;
    name: string;
    coefGeneral: number;
    coefPersonal: number;
}
export interface DealerMonthlyData {
    dealerId: number;
    salary: number;
    personalTurnover: number;
    vouchers: number;
}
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
//# sourceMappingURL=types.d.ts.map