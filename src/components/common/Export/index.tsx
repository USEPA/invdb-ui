import BaseButton from '@/components/base/Button';
import * as XLSX from 'xlsx';

export default function Export({
    summaryInfo,
    data,
    exportFilename = 'Exported Data'
}: {
    summaryInfo: any[][];
    data: any[];
    exportFilename?: string;
}) {
    const exportToExcel = () => {
        // Create a new workbook
        const wb = XLSX.utils.book_new();
        // Create a new worksheet with the summary info
        const ws = XLSX.utils.aoa_to_sheet(summaryInfo);

        // Insert two empty rows before appending data
        XLSX.utils.sheet_add_aoa(ws, [['', '', '']], { origin: -1 }); // Empty row 1
        XLSX.utils.sheet_add_aoa(ws, [['', '', '']], { origin: -1 }); // Empty row 2

        // Add the worksheet to the workbook
        XLSX.utils.book_append_sheet(wb, ws, exportFilename);
        XLSX.utils.sheet_add_json(ws, data, { origin: -1 });

        // Save the workbook as an Excel file
        XLSX.writeFile(wb, `${exportFilename}.xlsx`);
    };
    return <BaseButton onClick={exportToExcel}>Export to Excel</BaseButton>;
}
