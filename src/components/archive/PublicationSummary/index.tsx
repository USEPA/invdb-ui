import DataTable from '@/components/base/DataTable';
import { PubVersion } from '@/constants/PubVersion';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchiveCreateObject } from '@/models/IArchiveCreateObject';
import { IPublicationObject } from '@/models/IPublicationObject';
import { publicationService } from '@/services/publicationService';
import { formatDate } from '@/utils/dateUtil';
import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';

const label = { inputProps: { 'aria-label': 'Select Report' } };

export default function PublicationSummary({
    selectedObjects
}: {
    selectedObjects: React.RefObject<IArchiveCreateObject[]>;
}) {
    const { usecase, year } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.PUB_OBJECT_REFINEDTABLES(usecase.id, year),
        queryFn: () => publicationService().getRefinedTables(usecase.id, year)
    });
    //const selectedPubObjIds = useRef<number[]>([]);
    const headers: GridColDef[] = [
        {
            field: 'key',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <Checkbox
                        {...label}
                        onChange={(event) => handleChange(params.row.pubObjectId, event)}
                    />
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
                return `${formatDate(params.value)}  ${
                    params.row.lastRefinedUser ? '(' + params.row.lastRefinedUser + ')' : ''
                }`;
            }
        }
    ];
    const handleChange = (pubObjId: number, event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            // selectedPubObjIds.current.push(pubObjId);
            selectedObjects.current?.push({
                objectId: pubObjId,
                objectType: 'pubObject'
            });
        } else {
            const index = selectedObjects.current?.findIndex((a) => a.objectId === pubObjId);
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
