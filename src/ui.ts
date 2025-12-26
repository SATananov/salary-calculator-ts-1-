import { Dealer, DealerMonthlyData, CalculationResult } from './types.js';

// Селектори за елементи
const selectors = {
    dealerName: '#dealerName',
    coefGeneral: '#coefGeneral',
    coefPersonal: '#coefPersonal',
    globalTurnover: '#globalTurnover',
    month: '#month',
    year: '#year',
    dealersList: '#dealersList',
    resultsSection: '#resultsSection',
    resultsBody: '#resultsBody'
} as const;

// Вземане на елемент по селектор
function getElement<T extends HTMLElement>(selector: string): T {
    const element = document.querySelector(selector);
    if (!element) {
        throw new Error(`Елементът ${selector} не е намерен`);
    }
    return element as T;
}

// Вземане на стойност от input
export function getInputValue(selector: string): string {
    const input = getElement<HTMLInputElement>(selector);
    return input.value.trim();
}

// Вземане на числова стойност от input
export function getNumberValue(selector: string): number {
    const value = getInputValue(selector);
    return parseFloat(value) || 0;
}

// Изчистване на input поле
export function clearInput(selector: string): void {
    const input = getElement<HTMLInputElement>(selector);
    input.value = '';
}

// Вземане на данни за нов дилър от формата
export function getNewDealerData(): { name: string; coefGeneral: number; coefPersonal: number } | null {
    const name = getInputValue(selectors.dealerName);
    const coefGeneral = getNumberValue(selectors.coefGeneral);
    const coefPersonal = getNumberValue(selectors.coefPersonal);
    
    if (!name) {
        alert('Моля, въведи име на дилъра!');
        return null;
    }
    
    if (isNaN(coefGeneral) || coefGeneral === 0) {
        alert('Моля, въведи валиден коефициент за общ оборот!');
        return null;
    }
    
    if (isNaN(coefPersonal) || coefPersonal === 0) {
        alert('Моля, въведи валиден коефициент за собствен оборот!');
        return null;
    }
    
    return { name, coefGeneral, coefPersonal };
}

// Изчистване на формата за нов дилър
export function clearNewDealerForm(): void {
    clearInput(selectors.dealerName);
    clearInput(selectors.coefGeneral);
    clearInput(selectors.coefPersonal);
}

// Вземане на общия оборот
export function getGlobalTurnover(): number | null {
    const value = getNumberValue(selectors.globalTurnover);
    
    if (isNaN(value) || value === 0) {
        alert('Моля, въведи общия оборот!');
        return null;
    }
    
    return value;
}

// Вземане на избрания месец
export function getMonth(): string {
    const select = getElement<HTMLSelectElement>(selectors.month);
    return select.value;
}

// Вземане на годината
export function getYear(): number | null {
    const value = getNumberValue(selectors.year);
    
    if (isNaN(value) || value === 0) {
        alert('Моля, въведи година!');
        return null;
    }
    
    return value;
}

// Задаване на текущия месец и година по подразбиране
export function setDefaultMonthYear(): void {
    const now = new Date();
    const monthSelect = document.querySelector(selectors.month) as HTMLSelectElement;
    const yearInput = document.querySelector(selectors.year) as HTMLInputElement;
    
    if (monthSelect) {
        monthSelect.selectedIndex = now.getMonth();
    }
    
    if (yearInput) {
        yearInput.value = now.getFullYear().toString();
    }
}

// Запазване на текущите стойности от input полетата
function saveCurrentInputValues(dealers: Dealer[]): Map<number, { salary: string; turnover: string; vouchers: string }> {
    const savedValues = new Map();
    
    for (const dealer of dealers) {
        const salaryInput = document.querySelector(`#salary_${dealer.id}`) as HTMLInputElement;
        const turnoverInput = document.querySelector(`#turnover_${dealer.id}`) as HTMLInputElement;
        const vouchersInput = document.querySelector(`#vouchers_${dealer.id}`) as HTMLInputElement;
        
        if (salaryInput || turnoverInput || vouchersInput) {
            savedValues.set(dealer.id, {
                salary: salaryInput?.value || '',
                turnover: turnoverInput?.value || '',
                vouchers: vouchersInput?.value || ''
            });
        }
    }
    
    return savedValues;
}

// Възстановяване на стойностите в input полетата
function restoreInputValues(savedValues: Map<number, { salary: string; turnover: string; vouchers: string }>): void {
    savedValues.forEach((values, dealerId) => {
        const salaryInput = document.querySelector(`#salary_${dealerId}`) as HTMLInputElement;
        const turnoverInput = document.querySelector(`#turnover_${dealerId}`) as HTMLInputElement;
        const vouchersInput = document.querySelector(`#vouchers_${dealerId}`) as HTMLInputElement;
        
        if (salaryInput) salaryInput.value = values.salary;
        if (turnoverInput) turnoverInput.value = values.turnover;
        if (vouchersInput) vouchersInput.value = values.vouchers;
    });
}

// Рендериране на списъка с дилъри
export function renderDealers(dealers: Dealer[], onRemove: (id: number) => void): void {
    const container = getElement<HTMLDivElement>(selectors.dealersList);
    
    // Запазване на текущите стойности преди рендериране
    const savedValues = saveCurrentInputValues(dealers);
    
    if (dealers.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Няма добавени дилъри.</p>
                <p>Добави дилър от формата по-горе.</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = dealers.map(dealer => `
        <div class="dealer-card" data-dealer-id="${dealer.id}">
            <div class="dealer-header">
                <div>
                    <span class="dealer-name">${escapeHtml(dealer.name)}</span>
                    <div class="dealer-coefficients">
                        Коеф. общ: ${dealer.coefGeneral} | Коеф. собствен: ${dealer.coefPersonal}
                    </div>
                </div>
                <button class="btn-danger btn-remove" data-dealer-id="${dealer.id}">Изтрий</button>
            </div>
            <div class="dealer-inputs">
                <div class="form-group">
                    <label>Основна заплата</label>
                    <input type="number" id="salary_${dealer.id}" placeholder="Напр. 750" step="0.01">
                </div>
                <div class="form-group">
                    <label>Собствен оборот</label>
                    <input type="number" id="turnover_${dealer.id}" placeholder="Напр. 27582" step="0.01">
                </div>
                <div class="form-group">
                    <label>Ваучери за храна</label>
                    <input type="number" id="vouchers_${dealer.id}" placeholder="Напр. 200" step="0.01">
                </div>
            </div>
        </div>
    `).join('');
    
    // Възстановяване на запазените стойности
    restoreInputValues(savedValues);
    
    // Добавяне на event listeners за бутоните за изтриване
    const removeButtons = container.querySelectorAll('.btn-remove');
    removeButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const target = e.target as HTMLButtonElement;
            const dealerId = parseInt(target.dataset.dealerId || '0');
            if (dealerId && confirm('Сигурен ли си, че искаш да изтриеш този дилър?')) {
                onRemove(dealerId);
            }
        });
    });
}

// Вземане на месечните данни за всички дилъри
export function getMonthlyData(dealers: Dealer[]): Map<number, DealerMonthlyData> {
    const dataMap = new Map<number, DealerMonthlyData>();
    
    for (const dealer of dealers) {
        const salary = getNumberValue(`#salary_${dealer.id}`);
        const personalTurnover = getNumberValue(`#turnover_${dealer.id}`);
        const vouchers = getNumberValue(`#vouchers_${dealer.id}`);
        
        dataMap.set(dealer.id, {
            dealerId: dealer.id,
            salary,
            personalTurnover,
            vouchers
        });
    }
    
    return dataMap;
}

// Рендериране на резултатите
export function renderResults(results: CalculationResult[]): void {
    const section = getElement<HTMLDivElement>(selectors.resultsSection);
    const tbody = getElement<HTMLTableSectionElement>(selectors.resultsBody);
    
    section.style.display = 'block';
    
    // Показване на месец и година в заглавието
    if (results.length > 0) {
        const periodInfo = document.querySelector('.results-period');
        if (periodInfo) {
            periodInfo.textContent = `${results[0].month} ${results[0].year}`;
        }
    }
    
    tbody.innerHTML = results.map(r => `
        <tr>
            <td>${escapeHtml(r.name)}</td>
            <td class="number">${r.salary.toFixed(2)} лв.</td>
            <td class="number">${r.globalTurnover.toFixed(2)} лв.</td>
            <td class="number">${r.personalTurnover.toFixed(2)} лв.</td>
            <td class="number">${r.vouchers.toFixed(2)} лв.</td>
            <td class="number">${r.bruto.toFixed(2)} лв.</td>
            <td class="number ${r.bonus >= 0 ? 'bonus-positive' : 'bonus-negative'}">${r.bonus.toFixed(2)} лв.</td>
        </tr>
    `).join('');
    
    // Scroll към резултатите
    section.scrollIntoView({ behavior: 'smooth' });
}

// Скриване на резултатите
export function hideResults(): void {
    const section = getElement<HTMLDivElement>(selectors.resultsSection);
    section.style.display = 'none';
}

// Изчистване на всички месечни полета
export function clearAllMonthlyInputs(dealers: Dealer[]): void {
    // Изчистване на общия оборот
    const globalInput = document.querySelector(selectors.globalTurnover) as HTMLInputElement;
    if (globalInput) {
        globalInput.value = '';
    }
    
    // Изчистване на полетата за всеки дилър
    for (const dealer of dealers) {
        const salaryInput = document.querySelector(`#salary_${dealer.id}`) as HTMLInputElement;
        const turnoverInput = document.querySelector(`#turnover_${dealer.id}`) as HTMLInputElement;
        const vouchersInput = document.querySelector(`#vouchers_${dealer.id}`) as HTMLInputElement;
        
        if (salaryInput) salaryInput.value = '';
        if (turnoverInput) turnoverInput.value = '';
        if (vouchersInput) vouchersInput.value = '';
    }
}

// Escape на HTML за предотвратяване на XSS
function escapeHtml(text: string): string {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
