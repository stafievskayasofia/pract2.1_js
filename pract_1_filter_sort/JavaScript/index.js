const filterForm = document.getElementById('filter');
const findButton = document.getElementById('findButton');
const clearButton = document.getElementById('clearButton');

findButton.addEventListener('click', () => {
    resetSort('list', sortForm, buildings);
    filterTable(buildings, 'list', filterForm);
});

clearButton.addEventListener('click', () => {
    resetSort('list', sortForm, buildings);
    clearFilter('list', buildings, filterForm);
});

const sortForm = document.getElementById('sort');
const fieldsFirst = document.getElementById('fieldsFirst');
const fieldsSecond = document.getElementById('fieldsSecond');
const fieldsThird = document.getElementById('fieldsThird');

fieldsFirst.addEventListener('change', function() {
    if (this.value == 0) {
        fieldsSecond.value = 0;
        fieldsSecond.disabled = true;
        const secondCheckbox = document.getElementById('fieldsSecondDesc');
        if (secondCheckbox) secondCheckbox.checked = false;
        
        const fieldsThird = document.getElementById('fieldsThird');
        if (fieldsThird) {
            fieldsThird.value = 0;
            fieldsThird.disabled = true;
            const thirdCheckbox = document.getElementById('fieldsThirdDesc');
            if (thirdCheckbox) thirdCheckbox.checked = false;
        }
    } else {
        changeNextSelect(this, 'fieldsSecond');
    }
});

fieldsSecond.addEventListener('change', function() {
    changeNextSelect(this, 'fieldsThird');
});

const sortButton = document.getElementById('sortButton');
const resetSortButton = document.getElementById('resetSortButton');

sortButton.addEventListener('click', () => {
    sortTable('list', sortForm);
});

resetSortButton.addEventListener('click', () => {
    resetSort('list', sortForm, buildings);
});

document.addEventListener('DOMContentLoaded', () => {
    clearTable('list');
    createTable(buildings, 'list');
    
    if (buildings && buildings.length > 0 && sortForm) {
        setSortSelects(buildings[0], sortForm);
    }
});