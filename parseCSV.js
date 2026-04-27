const fs = require('fs');

const csvFilePath = './fictional_characters_db_v2.csv';


function parseCSV(filePath) {
    
  const csvContent = fs.readFileSync(filePath, 'utf-8');
  
  const lines = csvContent.split('\n');
  
  const headers = lines[0].split(',');
  
  const dataArray = [];

  
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '') {
      continue;
    }
    
    const values = lines[i].split(',');
    
    const obj = {};
    for (let j = 0; j < headers.length; j++) {
      obj[headers[j]] = values[j];
    }
    
    dataArray.push(obj);
  }
  
  return dataArray;
}


const resultado = parseCSV(csvFilePath);


console.log(resultado);


if (resultado) {
  fs.writeFileSync('./resultado_parseado.json', JSON.stringify(resultado, null, 2), 'utf-8');
  console.log('\n Archivo resultado_parseado.json creado correctamente');
}
