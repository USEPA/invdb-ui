import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import SourceFileDownload from '@/components/sourceFile/Download';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchivePackageRetrieve } from '@/models/IArchivePackageRetrieve';
import { archiveService } from '@/services/archiveService';
import { dateUtil } from '@/utils/dateUtil';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { MdDownload } from 'react-icons/md';
import PackageDownload from '../PackageDownload';
import DownloadOptionDialog from './DownloadOptionDialog';

export default function Retrieve() {
    const { usecase, year } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.ARCHIVE_PACKAGES(usecase.id, year),
        queryFn: () => archiveService().retrieveArchive(usecase.id, year)
    });
    const [archivePkg, setArchivePkg] = useState<IArchivePackageRetrieve>();
    const [openDialog, setOpenDialog] = useState(false);
    const [isSrcfileDownloading, setSrcfileDownloading] = useState(false);
    const [isNonSrcfileDownloading, setNonSrcfileDownloading] = useState(false);
    const headers: GridColDef[] = [
        {
            field: 'isDownloading',
            headerName: '',
            width: 3,
            renderCell: (params: GridRenderCellParams) => (
                <BaseButton
                    variant="text"
                    onClick={() => handleDialogOpen(params.row)}
                    style={{ textTransform: 'none' }}
                    disabled={params.value}
                >
                    {params.value} <MdDownload />
                </BaseButton>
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
                return `${dateUtil().todayDateFormatted(params.value)} (${
                    params.row.lastCreatedBy
                })`;
            }
        },
        { field: 'archiveDesc', headerName: 'Optional Description', flex: 0.25 }
    ];
    const handleDownload = (srcfileDownload: boolean, nonSrcfileDownload: boolean) => {
        setSrcfileDownloading(srcfileDownload);
        setNonSrcfileDownloading(nonSrcfileDownload);
        setOpenDialog(false);
    };
    const handleDialogOpen = (archivePkg: IArchivePackageRetrieve) => {
        setArchivePkg(archivePkg);
        setOpenDialog(true);
    };
    const handleDialogClose = () => {
        setOpenDialog(false);
    };
    const handleFileDownloadComplete = () => {
        // File download is complete, perform actions here
        setNonSrcfileDownloading(false);
        setSrcfileDownloading(false);
    };
    if (isLoading) return <>Loading...</>;
    const packages: IArchivePackageRetrieve[] = data
        ? data.map((d: IArchivePackageRetrieve) => {
              return {
                  ...d,
                  isDownloading: false
              } as IArchivePackageRetrieve;
          })
        : [];
    return (
        <>
            <DataTable columns={headers} rows={packages} rowIdColumn="id" />
            <DownloadOptionDialog
                openDialog={openDialog}
                handleDialogClose={handleDialogClose}
                handleDownload={handleDownload}
            />
            {archivePkg && (
                <>
                    {isNonSrcfileDownloading && (
                        <PackageDownload
                            archiveAttachmentId={archivePkg.archiveAttachmentId}
                            onComplete={() => setNonSrcfileDownloading(false)}
                        />
                    )}
                    {isSrcfileDownloading && (
                        <SourceFileDownload
                            ids={archivePkg.srcfileAttachmentIds}
                            queryEnabled={true}
                            onComplete={() => setSrcfileDownloading(false)}
                        />
                    )}
                </>
            )}
        </>
    );
}
