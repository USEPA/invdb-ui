import { QUERY_KEY } from '@/constants/QueryKey';
import { adminService } from '@/services/adminService';
import { CircularProgress } from '@mui/material';
import { GridColDef, GridRowsProp } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import CustomSelectCell from '../CustomSelectCell';
import TableRecords from '../TableRecords';
import { useYearUsecase } from '@/context/YearUsecaseContext';

export default function DimSourceName() {
    const tablename = 'DIM_SOURCE_NAME';
    const [rows, setRows] = useState<GridRowsProp>([]);
    const [pageLoading, setPageLoading] = useState(true);
    const [nextId, setNextId] = useState(0);
    const { usecase, yearId } = useYearUsecase();
    
    const { data: dimSourceData, isLoading: isDimSourceNameLoading, refetch } = useQuery({ 
        queryKey: QUERY_KEY.DIM_SOURCE_NAME(),    
        queryFn: () => adminService().filterDimSourceTable(usecase.id, yearId)
    });

    const { data: sectorData, isLoading: isSectorLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_SECTOR(),
        queryFn: () => adminService().queryTable('DIM_SECTOR')
    });

    const { data: categoryData, isLoading: isCategoryLoading } = useQuery({
        queryKey: QUERY_KEY.DIM_CATEGORY(),
        queryFn: () => adminService().queryTable('DIM_CATEGORY')
    });

    const {data: newDimSourceNameId, isLoading: isDimSourceNameMaxIdLoading} = useQuery({
        queryFn: () => adminService().getDimSourceNameMaxId()
    })

    useEffect(() => {
        refetch();
    }, [refetch, usecase.id]);

    useEffect(() => {
        refetch();
    }, [refetch, yearId]);
    
    useEffect(() => {
        if (!isDimSourceNameLoading && !isSectorLoading && !isCategoryLoading && dimSourceData && !isDimSourceNameMaxIdLoading) {
            setRows(dimSourceData);
            //max from response object is giving wrong id as not all rows are returned.
            //because data is filtered based on layer and year.
           // const maxId = Math.max(...dimSourceData.map((row) => row.id));
           // const maxId = newDimSourceNameId;
            setNextId(newDimSourceNameId + 1);
            setPageLoading(false);
        }
    }, [isDimSourceNameLoading, isSectorLoading, isCategoryLoading, dimSourceData, isDimSourceNameMaxIdLoading, newDimSourceNameId]);
    if (isDimSourceNameLoading || isSectorLoading || isCategoryLoading) return <CircularProgress />;
    const headers: GridColDef[] = [
        {
            field: 'id',
            headerName: 'Source Name Id',
            flex: 1,
            editable: true,
        },
        {
            field: 'name',
            headerName: 'Source Name',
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
        },
        {
            field: 'categoryId',
            headerName: 'Category',
            flex: 1,
            editable: true,
            renderCell: (params) => {
                const cat = categoryData.find((s) => s.categoryId === params.value);
                if(cat && cat.categoryActive != null && cat.categoryActive != undefined && cat.categoryActive.includes(yearId)) {
                    console.log(`found categoryActive ${cat.categoryActive} and yearId ${yearId}`);
                    return cat.categoryName;
                } else {
                    console.log(`not found categoryActive yearId ${yearId}`);
                    return '';
                }
            },
            renderEditCell: (params) => (
                <CustomSelectCell
                    params={params}
                    options={categoryData.filter(e => e.categoryActive != null && e.categoryActive.includes(yearId))}
                    idProperty="categoryId"
                    nameProperty="categoryName"
                />
            ),
        },
        {
            field: 'subCategory1',
            headerName: 'Sub Category',
            flex: 1,
            editable: true,
            renderCell: (params) => {
                return  params.value;
            }
        }

    ];
    const newRowTemplate = {
        id: nextId,
        name: '',
        sectorId:'',
        categoryId:'',
        subCategory1:'',
        pubYearId: yearId,
        layerId: usecase.id
    };
    return ( 
        <TableRecords
            rows={rows}
            headers={headers}
            setRows={setRows}
            isLoading={pageLoading}
            rowIdColumn="id"
            newRowTemplate={newRowTemplate}
            tablename={tablename}
        />
    );
}
