import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { CircularProgress, MenuItem, Select } from '@mui/material';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import TableRecords from '../TableRecords';
import CustomSelectCell from '../CustomSelectCell';

export default function DimSubsector() {
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [nextId, setNextId] = useState(0);
    const { data: subsectorData, isLoading: isSubsectorLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_SUBSECTOR(),
        queryFn: () => adminService().queryTable('DIM_SUBSECTOR')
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
    const fieldToFocus = 'subsectorCode';
    return (
        <TableRecords
            rows={rows}
            headers={headers}
            setRows={setRows}
            isLoading={pageLoading}
            rowIdColumn="subsectorId"
            newRowTemplate={newRowTemplate}
            fieldToFocus={fieldToFocus}
        />
    );
}
