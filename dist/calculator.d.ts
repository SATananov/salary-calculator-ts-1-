import { Dealer, DealerMonthlyData, CalculationResult } from './types.js';
export declare function calculateBruto(salary: number, globalTurnover: number, personalTurnover: number, coefGeneral: number, coefPersonal: number): number;
export declare function calculateBonus(bruto: number, salary: number, vouchers: number): number;
export declare function calculateForDealer(dealer: Dealer, monthlyData: DealerMonthlyData, globalTurnover: number, month: string, year: number): CalculationResult;
export declare function calculateForAllDealers(dealers: Dealer[], monthlyDataMap: Map<number, DealerMonthlyData>, globalTurnover: number, month: string, year: number): CalculationResult[];
//# sourceMappingURL=calculator.d.ts.map