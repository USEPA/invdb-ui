import DataTable from '@/components/base/DataTable';
import { usePublication } from '@/context/PublicationContext';
import { formatDate } from '@/utils/dateUtil';
import { Button } from '@mui/material';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';

export default function Unredacted() {
    const { pubObjects } = usePublication();
    const headers: GridColDef[] = [
        {
            field: 'pubObjectId',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Button>{params.row.prepareButtonText}</Button>
                </>
            )
        },
        {
            field: 'rowName',
            headerName: 'Unredacted Table Name',
            flex: 0.75
        },
        {
            field: 'totalRecordsRaw',
            headerName: 'Records',
            flex: 0.25
        },
        {
            field: 'lastImportDate',
            headerName: 'Last Import',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
        },
        {
            field: 'lastRefinedDate',
            headerName: 'Last Redacted/Refined',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
        },
        {
            field: 'refinedTablename',
            headerName: 'Refined Table Name',
            flex: 0.25
        }
    ];
    return (
        <Box>
            <Card>
                <CardContent>
                    <DataTable columns={headers} rows={pubObjects} rowIdColumn="pubObjectId" />
                </CardContent>
            </Card>
        </Box>
    );
}
