import DataTable from '@/components/base/DataTable';
import { IDimQCReportRow } from '@/models/IDimQCReportRow';
import { reportRowUtil } from '../reportRowUtil';

export default function QcDiffDefaultDisplay(props) {
    const data = props.data;
    const headers = props.headers;
    const displayRows: IDimQCReportRow[] = [];
    const { setDisplayRows } = reportRowUtil(props.filterValue);
    const reportRows: IDimQCReportRow[] = data ? data[0]['reportRows'] : [];
    reportRows.forEach((reportRow) => {
        setDisplayRows(reportRow, displayRows);
    });

    const filterDataTable = (rowValues) => {
        return (
            <DataTable
                columns={headers}
                rows={rowValues}
                rowIdColumn="reportRowId"
                customStyle={{ maxHeight: '700px', overflowY: 'auto' }}
            />
        );
    };

    return (
        <>
            <h4>Report Title: {props.reportTitle}</h4>
            {filterDataTable(displayRows)}
            {reportRows.length > 0 && (
                <div
                    style={{
                        padding: '10px'
                    }}
                ></div>
            )}
        </>
    );
}
