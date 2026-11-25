const excelJs = require('exceljs');

async function readExcel(worksheet, searchText){
    let output = {};
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if(cell.value == searchText){
                output.row = rowNumber;
                output.col = cellNumber;
            }
        })
    });
    return output;
}

async function writeToExcel(searchText, replaceText, {row, col}, filePath, sheet){
    const workbook = new excelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheet);
    const output = await readExcel(worksheet, searchText);
    const cell = worksheet.getCell(output.row+row, output.col+col);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);

}
module.exports = { writeToExcel };

// writeToExcel("Apple", "415", {row:0, col: 2}, "excel_download_test.xlsx", "Sheet1");