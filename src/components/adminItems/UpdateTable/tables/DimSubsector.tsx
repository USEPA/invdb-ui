import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import CustomSelectCell from '../CustomSelectCell';
import TableRecords from '../TableRecords';

export default function DimSubsector() {
    const tablename = 'DIM_SUBSECTOR';
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [nextId, setNextId] = useState(0);
    const { data: subsectorData, isLoading: isSubsectorLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_SUBSECTOR(),
        queryFn: () => adminService().queryTable(tablename)
    });
    const { data: sectorData, isLoading: isSectorLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_SECTOR(),
        queryFn: () => adminService().queryTable('DIM_SECTOR')
    });
    useEffect(() => {
        if (!isSectorLoading && !isSubsectorLoading && subsectorData) {
            setRows(subsectorData);
            const maxId = Math.max(...subsectorData.map((row) => row.subsectorId));
            setNextId(maxId + 1);
            setPageLoading(false);
        }
    }, [isSubsectorLoading, isSectorLoading, subsectorData]);
    if (isSectorLoading || isSubsectorLoading) return <CircularProgress />;
    const headers: GridColDef[] = [
        {
            field: 'subsectorCode',
            headerName: 'Subsector Code',
            flex: 1,
            editable: true
        },
        {
            field: 'subsectorName',
            headerName: 'Subsector Name',
            flex: 1,
            editable: true
        },
        {
            field: 'sectorId',
            headerName: 'Sector',
            flex: 1,
            editable: true,
            renderCell: (params) => {
                const sector = sectorData.find((s) => s.sectorId === params.value);
                return sector ? sector.sectorName : '';
            },
            renderEditCell: (params) => (
                <CustomSelectCell
                    params={params}
                    options={sectorData}
                    idProperty="sectorId"
                    nameProperty="sectorName"
                />
            )
        }
    ];
    const newRowTemplate = {
        id: nextId,
        subsectorId: nextId,
        sectorId: '',
        subsectorCode: '',
        subsectorName: ''
    };
    return (
        <TableRecords
            rows={rows}
            headers={headers}
            setRows={setRows}
            isLoading={pageLoading}
            rowIdColumn="subsectorId"
            newRowTemplate={newRowTemplate}
            tablename={tablename}
        />
    );
}
