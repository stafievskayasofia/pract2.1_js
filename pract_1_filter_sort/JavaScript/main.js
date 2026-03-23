document.addEventListener("DOMContentLoaded", function() {
    createTable(buildings, 'list');
})

const createOption = (str, val) => {
    let item = document.createElement('option');
    item.text = str;
    item.value = val;
    return item;
}

const setSortSelect = (arr, sortSelect) => {
    sortSelect.append(createOption('Нет', 0));
    arr.forEach((item, index) => {
        sortSelect.append(createOption(item, index + 1));
    });
}

const setSortSelects = (data, dataForm) => { 
    const head = Object.keys(data);
    const allSelect = dataForm.getElementsByTagName('select');
    
    for (const item of dataForm.elements) {
        if (item.tagName === 'SELECT') {
            setSortSelect(head, item);
            
            const selectIndex = Array.from(allSelect).indexOf(item);
            if (selectIndex > 0) {
                item.disabled = true;
            }
        }
    }
}

const changeNextSelect = (curSelect, nextSelectId) => {
    let nextSelect = document.getElementById(nextSelectId);
    
    if (!nextSelect) return;
    const oldNextValue = nextSelect.value;

    nextSelect.innerHTML = curSelect.innerHTML;

    if (curSelect.value != 0) {
        const optionToRemove = nextSelect.querySelector(`option[value="${curSelect.value}"]`);
        if (optionToRemove) {
            optionToRemove.remove();
        }
        
        if (oldNextValue === curSelect.value) {
            nextSelect.value = 0;
        }
        
        nextSelect.disabled = false;
    } else {
        nextSelect.disabled = true;
        nextSelect.value = 0;
    }
    
    const nextCheckbox = document.getElementById(nextSelectId + 'Desc');
    if (nextCheckbox) {
        nextCheckbox.checked = false;
    }
}
