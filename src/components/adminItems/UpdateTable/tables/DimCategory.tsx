import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import CustomSelectCell from '../CustomSelectCell';
import TableRecords from '../TableRecords';


export default function DimCategory() {
    const tablename = 'DIM_CATEGORY';
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [nextId, setNextId] = useState(0);
    const { data: categoryData, isLoading: isCategoryLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_CATEGORY(),
        queryFn: () => adminService().queryTable(tablename)
    });
    const { data: subsectorData, isLoading: isSubsectorLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_SUBSECTOR(),
        queryFn: () => adminService().queryTable('DIM_SUBSECTOR')
    });
    useEffect(() => {
        if (!isSubsectorLoading && !isCategoryLoading && categoryData) {
            setRows(categoryData);
            const maxId = Math.max(...categoryData.map((row) => row.categoryId));
            setNextId(maxId + 1);
            setPageLoading(false);
        }
    }, [isSubsectorLoading, isCategoryLoading, categoryData]);
    if (isCategoryLoading || isSubsectorLoading) return <CircularProgress />;
    const headers: GridColDef[] = [
        {
            field: 'categoryCode',
            headerName: 'Category Code',
            flex: 1,
            editable: true
        },
        {
            field: 'categoryName',
            headerName: 'Category Name',
            flex: 1,
            editable: true
        },
        {
            field: 'categoryId',
            headerName: 'Category Id',
            flex: 1,
            editable: false
        },        
        {
            field: 'subsectorId',
            headerName: 'Subsector',
            flex: 1,
            editable: true,
            renderCell: (params) => {
                const subsector = subsectorData.find((s) => s.subsectorId === params.value);
                return subsector ? subsector.subsectorName : params.row.subsectorName + " *";
            },
            renderEditCell: (params) => (
                <CustomSelectCell
                    params={params}
                    options={subsectorData}
                    idProperty="subsectorId"
                    nameProperty="subsectorName"
                />
            )
        }
    ];
    const newRowTemplate = {
        id: nextId,
        categoryId: nextId,
        categoryCode: '',
        categoryName: '',
        subsectorId: ''
    };
    return (
        <div>
            <TableRecords
                rows={rows}
                headers={headers}
                setRows={setRows}
                isLoading={pageLoading}
                rowIdColumn="categoryId"
                newRowTemplate={newRowTemplate}
                tablename={tablename}
            />
            <div>* indicates a more recent subsector id with the same name is available </div>
        </div>
    );
}
