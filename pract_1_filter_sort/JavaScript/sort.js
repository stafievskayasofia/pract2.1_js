const createSortArr = (data) => {
    let sortArr = [];
    
    const sortSelects = data.getElementsByTagName('select');
    
    for (const item of sortSelects) {   
        const keySort = item.value;
        if (keySort == 0) {
            break;
        }
        const desc = document.getElementById(item.id + 'Desc').checked;
        sortArr.push(
          {column: keySort - 1, 
           direction: desc}
        ); 
    }
    return sortArr; 
};

const sortTable = (idTable, formData) => {
    const sortArr = createSortArr(formData);
    
    if (sortArr.length === 0) {
        clearTable(idTable);
        createTable(buildings, idTable);
        return false;
    }
    let table = document.getElementById(idTable);
    let rowData = Array.from(table.rows);
    
     const headerRow = rowData.shift();
    
    rowData.sort((first, second) => {
        for (let { column, direction } of sortArr) {
           const firstCell = first.cells[column].innerHTML;
           const secondCell = second.cells[column].innerHTML;

           let comparison;
           if (column === 4 || column === 5 || column === 6) {
               const firstNum = parseFloat(firstCell) || 0;
               const secondNum = parseFloat(secondCell) || 0;
               comparison = firstNum - secondNum;
           } else {
               comparison = firstCell.localeCompare(secondCell);
           }
           
           if (comparison !== 0) {
             return (direction ? -comparison : comparison);
          }
        }
        return 0; 
    });
    
    table.append(headerRow);
	
	let tbody = document.createElement('tbody');
    rowData.forEach(item => {
        tbody.append(item);
    });
	table.append(tbody);
}

const resetSort = (idTable, sortForm, data) => {
    const selects = sortForm.getElementsByTagName('select');
    for (let select of selects) {
        select.innerHTML = ''; 
    }
    const checkboxes = sortForm.querySelectorAll('input[type="checkbox"]');
    for (let check of checkboxes) {
        check.checked = false; 
    }
    if (data && data.length > 0 && sortForm) {
        setSortSelects(data[0], sortForm);
    }
    
    const filterForm = document.getElementById('filter');
    clearTable(idTable);
    filterTable(buildings, 'list', filterForm);
}