import DataTable from '@/components/base/DataTable';
import { PubVersion } from '@/constants/PubVersion';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchiveObject } from '@/models/IArchiveObject';
import { IPublicationObject } from '@/models/IPublicationObject';
import { publicationService } from '@/services/publicationService';
import { dateUtil } from '@/utils/dateUtil';

import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';

const label = { inputProps: { 'aria-label': 'Select Report' } };

export default function PublicationSummary({
    selectedObjects
}: {
    selectedObjects: React.RefObject<IArchiveObject[]>;
}) {
    const { usecase, year } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.PUB_OBJECT_REFINEDTABLES(usecase.id, year),
        queryFn: () => publicationService().getRefinedTables(usecase.id, year)
    });
    const headers: GridColDef[] = [
        {
            field: 'key',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Checkbox {...label} onChange={(event) => handleChange(params.row, event)} />
                </>
            )
        },
        {
            field: 'pubVersionName',
            headerName: 'Version',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value) return `${PubVersion[params.value]}`;
            }
        },
        { field: 'refinedTablename', headerName: 'Refined Table Name', flex: 1 },
        {
            field: 'lastRefinedDate',
            headerName: 'Last Created',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value == null) {
                    return '';
                }
                return `${dateUtil().formatDate(params.value)}  ${
                    params.row.lastRefinedUser ? '(' + params.row.lastRefinedUser + ')' : ''
                }`;
            }
        }
    ];
    const handleChange = (
        pubObject: IPublicationObject,
        event: React.ChangeEvent<HTMLInputElement>
    ) => {
        if (event.target.checked) {
            selectedObjects.current?.push({
                objectType: 'publication',
                objectName: pubObject.refinedTablename,
                objectAttachmentId: pubObject.pubObjectId
            } as IArchiveObject);
        } else {
            const index = selectedObjects.current?.findIndex(
                (a) => a.objectAttachmentId === pubObject.pubObjectId
            );
            if (index && index >= 0) selectedObjects.current?.splice(index, 1);
        }
    };
    if (isLoading) return <>Loading...</>;
    const pubObjects: IPublicationObject[] = data ? (data as IPublicationObject[]) : [];
    return (
        <>
            <DataTable columns={headers} rows={pubObjects} rowIdColumn="pubObjectId" />
        </>
    );
}
