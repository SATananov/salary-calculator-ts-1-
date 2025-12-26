import { Dealer, CalculationResult, ExcelRow } from './types.js';
import { loadDealers, addDealer, removeDealer } from './storage.js';
import { calculateForAllDealers } from './calculator.js';
import * as UI from './ui.js';

// Деклариране на XLSX (зарежда се от CDN)
declare const XLSX: any;

// Състояние на приложението
let dealers: Dealer[] = [];
let results: CalculationResult[] = [];

// Инициализация
function init(): void {
    // Зареждане на дилърите от localStorage
    dealers = loadDealers();
    
    // Рендериране на дилърите
    UI.renderDealers(dealers, handleRemoveDealer);
    
    // Задаване на текущия месец и година
    UI.setDefaultMonthYear();
    
    // Закачане на event listeners
    setupEventListeners();
    
    console.log('Приложението е заредено успешно!');
}

// Настройка на event listeners
function setupEventListeners(): void {
    // Бутон за добавяне на дилър
    const addButton = document.getElementById('btnAddDealer');
    addButton?.addEventListener('click', handleAddDealer);
    
    // Бутон за изчисляване
    const calculateButton = document.getElementById('btnCalculate');
    calculateButton?.addEventListener('click', handleCalculate);
    
    // Бутон за изчистване
    const clearButton = document.getElementById('btnClear');
    clearButton?.addEventListener('click', handleClear);
    
    // Бутон за експорт
    const exportButton = document.getElementById('btnExport');
    exportButton?.addEventListener('click', handleExport);
    
    // Enter key за добавяне на дилър
    const dealerInputs = ['#dealerName', '#coefGeneral', '#coefPersonal'];
    dealerInputs.forEach(selector => {
        const input = document.querySelector(selector);
        input?.addEventListener('keypress', (e) => {
            if ((e as KeyboardEvent).key === 'Enter') {
                handleAddDealer();
            }
        });
    });
}

// Обработка на добавяне на дилър
function handleAddDealer(): void {
    const data = UI.getNewDealerData();
    
    if (!data) {
        return;
    }
    
    dealers = addDealer(dealers, data.name, data.coefGeneral, data.coefPersonal);
    UI.renderDealers(dealers, handleRemoveDealer);
    UI.clearNewDealerForm();
    UI.hideResults();
    results = [];
    
    console.log(`Добавен дилър: ${data.name}`);
}

// Обработка на изтриване на дилър
function handleRemoveDealer(id: number): void {
    dealers = removeDealer(dealers, id);
    UI.renderDealers(dealers, handleRemoveDealer);
    UI.hideResults();
    results = [];
    
    console.log(`Изтрит дилър с ID: ${id}`);
}

// Обработка на изчисляване
function handleCalculate(): void {
    const globalTurnover = UI.getGlobalTurnover();
    const month = UI.getMonth();
    const year = UI.getYear();
    
    if (globalTurnover === null || year === null) {
        return;
    }
    
    if (dealers.length === 0) {
        alert('Няма добавени дилъри!');
        return;
    }
    
    const monthlyData = UI.getMonthlyData(dealers);
    results = calculateForAllDealers(dealers, monthlyData, globalTurnover, month, year);
    
    UI.renderResults(results);
    
    console.log('Изчислението е завършено:', results);
}

// Обработка на изчистване на данни
function handleClear(): void {
    if (confirm('Сигурен ли си, че искаш да изчистиш всички въведени данни?')) {
        UI.clearAllMonthlyInputs(dealers);
        UI.hideResults();
        results = [];
        
        console.log('Данните са изчистени');
    }
}

// Обработка на експорт в Excel
function handleExport(): void {
    if (results.length === 0) {
        alert('Първо изчисли заплатите!');
        return;
    }
    
    // Подготовка на данните за Excel
    const excelData: ExcelRow[] = results.map(r => ({
        'Месец': r.month,
        'Година': r.year,
        'Име': r.name,
        'Основна заплата': r.salary,
        'Общ оборот': r.globalTurnover,
        'Собствен оборот': r.personalTurnover,
        'Коеф. общ': r.coefGeneral,
        'Коеф. собствен': r.coefPersonal,
        'Ваучери': r.vouchers,
        'Бруто': r.bruto,
        'Бонус': r.bonus
    }));
    
    // Създаване на workbook
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(excelData);
    
    // Настройка на ширините на колоните
    ws['!cols'] = [
        { wch: 12 },  // Месец
        { wch: 8 },   // Година
        { wch: 15 },  // Име
        { wch: 15 },  // Основна заплата
        { wch: 15 },  // Общ оборот
        { wch: 15 },  // Собствен оборот
        { wch: 12 },  // Коеф. общ
        { wch: 14 },  // Коеф. собствен
        { wch: 12 },  // Ваучери
        { wch: 12 },  // Бруто
        { wch: 12 }   // Бонус
    ];
    
    XLSX.utils.book_append_sheet(wb, ws, 'Заплати');
    
    // Генериране на име на файла с месец и година
    const month = results[0].month;
    const year = results[0].year;
    const fileName = `Заплати_${month}_${year}.xlsx`;
    
    // Сваляне на файла
    XLSX.writeFile(wb, fileName);
    
    console.log(`Експортиран файл: ${fileName}`);
}

// Стартиране при зареждане на страницата
document.addEventListener('DOMContentLoaded', init);
