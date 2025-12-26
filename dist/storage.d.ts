import { Dealer } from './types.js';
export declare function loadDealers(): Dealer[];
export declare function saveDealers(dealers: Dealer[]): void;
export declare function addDealer(dealers: Dealer[], name: string, coefGeneral: number, coefPersonal: number): Dealer[];
export declare function removeDealer(dealers: Dealer[], id: number): Dealer[];
export declare function clearAllDealers(): void;
//# sourceMappingURL=storage.d.ts.map