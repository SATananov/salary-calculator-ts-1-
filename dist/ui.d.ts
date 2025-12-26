import { Dealer, DealerMonthlyData, CalculationResult } from './types.js';
export declare function getInputValue(selector: string): string;
export declare function getNumberValue(selector: string): number;
export declare function clearInput(selector: string): void;
export declare function getNewDealerData(): {
    name: string;
    coefGeneral: number;
    coefPersonal: number;
} | null;
export declare function clearNewDealerForm(): void;
export declare function getGlobalTurnover(): number | null;
export declare function getMonth(): string;
export declare function getYear(): number | null;
export declare function setDefaultMonthYear(): void;
export declare function renderDealers(dealers: Dealer[], onRemove: (id: number) => void): void;
export declare function getMonthlyData(dealers: Dealer[]): Map<number, DealerMonthlyData>;
export declare function renderResults(results: CalculationResult[]): void;
export declare function hideResults(): void;
export declare function clearAllMonthlyInputs(dealers: Dealer[]): void;
//# sourceMappingURL=ui.d.ts.map