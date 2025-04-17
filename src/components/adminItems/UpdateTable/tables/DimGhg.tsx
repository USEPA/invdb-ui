import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import CustomSelectCell from '../CustomSelectCell';
import TableRecords from '../TableRecords';

export default function DimGhg() {
    const tablename = 'DIM_GHG';
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [nextId, setNextId] = useState(0);
    const { data: ghgData, isLoading: isGhgLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_GHG(),
        queryFn: () => adminService().queryTable(tablename)
    });
    const { data: ghgCategoryData, isLoading: isGhgCategoryLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_GHG_CATEGORY(),
        queryFn: () => adminService().queryTable('DIM_GHG_CATEGORY')
    });
    useEffect(() => {
        if (!isGhgCategoryLoading && !isGhgLoading && ghgData) {
            setRows(ghgData);
            const maxId = Math.max(...ghgData.map((row) => row.id));
            setNextId(maxId + 1);
            setPageLoading(false);
        }
    }, [isGhgCategoryLoading, isGhgLoading, ghgData]);
    if (isGhgLoading || isGhgCategoryLoading) return <CircularProgress />;
    const headers: GridColDef[] = [
        {
            field: 'ghgCode',
            headerName: 'GHG Code',
            flex: 1,
            editable: true
        },
        {
            field: 'ghgLongName',
            headerName: 'GHG Long Name',
            flex: 1,
            editable: true
        },
        {
            field: 'ghgCategoryId',
            headerName: 'GHG Category',
            flex: 1,
            editable: true,
            renderCell: (params) => {
                const ghgCategory = ghgCategoryData.find((s) => s.ghgCategoryId === params.value);
                return ghgCategory ? ghgCategory.ghgCategoryName : '';
            },
            renderEditCell: (params) => (
                <CustomSelectCell
                    params={params}
                    options={ghgCategoryData}
                    idProperty="ghgCategoryId"
                    nameProperty="ghgCategoryName"
                />
            )
        },
        {
            field: 'ar4Gwp',
            headerName: 'AR4 Gwp',
            flex: 0.5,
            type: 'number',
            editable: true
        },
        {
            field: 'ar5Gwp',
            headerName: 'AR5 Gwp',
            flex: 0.5,
            type: 'number',
            editable: true
        },
        {
            field: 'ar5fGwp',
            headerName: 'AR5 Feedback Gwp',
            flex: 0.5,
            type: 'number',
            editable: true
        },
        {
            field: 'ar6Gwp',
            headerName: 'AR6 Gwp',
            flex: 0.5,
            type: 'number',
            editable: true
        },
        {
            field: 'ghgFormula',
            headerName: 'GHG Formula',
            flex: 1,
            editable: true
        },
        {
            field: 'ghgrpGhgId',
            headerName: 'GHGRP GHG Id',
            flex: 1,
            type: 'number',
            editable: true
        },
        {
            field: 'ghgShortname',
            headerName: 'GHG Short Name',
            flex: 1,
            editable: true
        },
        {
            field: 'casNo',
            headerName: 'CAS Number',
            flex: 0.3,
            editable: true
        }
    ];
    const newRowTemplate = {
        id: nextId,
        ghgCode: '',
        ghgLongName: '',
        ghgCategoryId: '',
        ar4Gwp: '',
        ar5Gwp: '',
        ar5fGwp: '',
        ar6Gwp: '',
        ghgFormula: '',
        ghgrpGhgId: '',
        ghgShortname: '',
        casNo: ''
    };
    return (
        <TableRecords
            rows={rows}
            headers={headers}
            setRows={setRows}
            isLoading={pageLoading}
            newRowTemplate={newRowTemplate}
            tablename={tablename}
        />
    );
}
