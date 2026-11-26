import excelJs, { type Cell } from "exceljs";

export type CellCoordinates = {
    row: number;
    col: number;
}

export async function readExcel(worksheet: excelJs.Worksheet, 
    searchText: string | number):Promise<CellCoordinates | null>{
    let match: CellCoordinates | null = null;
    worksheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, cellNumber) => {
            if(cell.value == searchText){
                match = {row: rowNumber, col: cellNumber};
            }
        })
    });
    return match;
}

export async function writeToExcel(searchText: string, replaceText: string, {row, col}: CellCoordinates, filePath: string, sheet: string){
    const workbook = new excelJs.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet(sheet);
    if (!worksheet) {
        throw new Error(`Worksheet "${sheet}" not found in "${filePath}"`);
    }
    const output = await readExcel(worksheet, searchText);
    if(!output){
        throw new Error(`Value "${searchText}" not found in worksheet "${sheet}"`);
    }
    const cell = worksheet.getCell(output.row+row, output.col+col);
    cell.value = replaceText;
    await workbook.xlsx.writeFile(filePath);

}


// writeToExcel("Apple", "415", {row:0, col: 2}, "excel_download_test.xlsx", "Sheet1");