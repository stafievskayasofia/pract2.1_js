const correspond = {
    "Название": "name",
    "Тип": "type",
    "Страна": "country",
    "Город": "city",
    "Год": ["yearFrom", "yearTo"],
    "Посетителей": ["visitorsFrom", "visitorsTo"],
    "Стоимость": ["costFrom", "costTo"]
};

const dataFilter = (dataForm) => {
    let dictFilter = {};

    for (const item of dataForm.elements) {
        let valInput = item.value;

        if (item.type === "text") {
            valInput = valInput.toLowerCase();
        } 
        
        if (item.type === "number") {
            if (item.value === "") {
                if (item.id.includes("From")) {
                    valInput = -Infinity;
                } else if (item.id.includes("To")) {
                    valInput = Infinity;
                }
            } else {
                valInput = Number(valInput);
            }
        }
        
        dictFilter[item.id] = valInput;
    }       
    return dictFilter;
}

const filterTable = (data, idTable, dataForm) =>{
    const datafilter = dataFilter(dataForm);
    
    let tableFilter = data.filter(item => {
        let result = true;
        
        Object.entries(item).map(([key, val]) => {
            
            if (typeof val == 'string') {
                result &&= val.toLowerCase().includes(datafilter[correspond[key]]) 
                
            }
            
            if (key === 'Год') {
                const [fromField, toField] = correspond["Год"];
                const fromValue = datafilter[fromField];
                const toValue = datafilter[toField];
                
                if (val === '-') {
                    if (fromValue !== -Infinity || toValue !== Infinity) {
                        result &&= false;
                    }
                } else {
                    result &&= (val >= fromValue && val <= toValue);
                }
            }
            
            if (key === 'Посетителей') {
                const [fromField, toField] = correspond["Посетителей"];
                const fromValue = datafilter[fromField];
                const toValue = datafilter[toField];
                
                result &&= (val >= fromValue && val <= toValue);
            }
            
            if (key === 'Стоимость') {
                const [fromField, toField] = correspond["Стоимость"];
                const fromValue = datafilter[fromField];
                const toValue = datafilter[toField];
                
                result &&= (val >= fromValue && val <= toValue);
            }
         });

         return result;
    });     

    clearTable(idTable);
    
    if (tableFilter.length === 0) {
        const table = document.getElementById(idTable);
        const header = Object.keys(data[0]);
        const headerRow = createHeaderRow(header);
        table.append(headerRow);
    } else {
        createTable(tableFilter, idTable);
    }  
}

const clearFilter = (idTable, data, dataForm) => {
    for (const item of dataForm.elements) {
        if (item.type === "text" || item.type === "number") {
            item.value = "";
        }
    }
    clearTable(idTable);
    createTable(data, idTable);
}