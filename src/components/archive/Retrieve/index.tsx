import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchivePackageRetrieve } from '@/models/IArchivePackageRetrieve';
import { archiveService } from '@/services/archiveService';
import { dateUtil } from '@/utils/dateUtil';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import DownloadOption from './DownloadOption';

export default function Retrieve() {
    const { usecase, year } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.ARCHIVE_PACKAGES(usecase.id, year),
        queryFn: () => archiveService().retrieveArchive(usecase.id, year)
    });
    const [packages, setPackages] = useState<IArchivePackageRetrieve[]>([]);
    const headers: GridColDef[] = [
        {
            field: 'filesToDownload',
            headerName: '',
            width: 3,
            renderCell: (params: GridRenderCellParams) => (
                <DownloadOption
                    archivePkg={params.row}
                    updatePackage={updatePackage}
                    key={params.row.id}
                />
            )
        },
        {
            field: 'archiveName',
            headerName: 'Archive Name',
            flex: 0.5
        },
        { field: 'eventTypeName', headerName: 'Event Type', flex: 0.25 },
        {
            field: 'lastCreatedDate',
            headerName: 'Archive Created',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value == null) {
                    return '';
                }
                return `${dateUtil().formatDate(params.value, 'yyyy-MM-dd')} (${
                    params.row.lastCreatedBy
                })`;
            }
        },
        { field: 'archiveDesc', headerName: 'Optional Description', flex: 0.25 }
    ];
    const updatePackage = (newPkg: IArchivePackageRetrieve) => {
        setPackages((prevPackages) =>
            prevPackages.map((pkg) => (pkg.id === newPkg.id ? { ...newPkg } : pkg))
        );
    };
    useEffect(() => {
        if (!isLoading && data) {
            setPackages(
                data.map((d: IArchivePackageRetrieve) => {
                    return {
                        ...d,
                        noOfFilesToDownload: 0
                    } as IArchivePackageRetrieve;
                })
            );
        }
    }, [isLoading, data]);
    if (isLoading) return <>Loading...</>;
    return <DataTable columns={headers} rows={packages} rowIdColumn="id" />;
}
