import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchivePackageRetrieve } from '@/models/IArchivePackageRetrieve';
import { archiveService } from '@/services/archiveService';
import { dateUtil } from '@/utils/dateUtil';
import { DialogActions, DialogContent, DialogTitle } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { MdDownload } from 'react-icons/md';

export default function Retrieve() {
    const { usecase, year } = useYearUsecase();
    const { data, isLoading } = useQuery({
        queryKey: QUERY_KEY.ARCHIVE_PACKAGES(usecase.id, year),
        queryFn: () => archiveService().retrieveArchive(usecase.id, year)
    });
    const [packageDownload, setPackageDownload] = useState(false);
    const [packageId, setPackageId] = useState(0);
    const [packageAttachmentId, setPackageAttachmentId] = useState(0);
    const [openDialog, setOpenDialog] = useState(false);
    const [downloadOption, setDownloadOption] = useState('both');
    // const [downloadSrcfiles, setDownloadSrcfiles] = useState(true);
    // const [downloadNonSrcfiles, setDownloadNonSrcfiles] = useState(true);
    const headers: GridColDef[] = [
        {
            field: 'id',
            headerName: '',
            width: 7,
            renderCell: (params: GridRenderCellParams) => (
                <BaseButton
                    variant="text"
                    onClick={() => handleDialogOpen(params.value, params.row.pkgAttachmentId)}
                    style={{ textTransform: 'none' }}
                >
                    <MdDownload />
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
    const handleDownload = () => {
        setPackageDownload(true);
    };
    const handleDialogOpen = (id: number, attachmentId: number) => {
        setOpenDialog(true);
        setPackageId(id);
        setPackageAttachmentId(attachmentId);
    };
    const handleDialogClose = () => {
        setOpenDialog(false);
    };
    const handleChange = (event) => {
        setDownloadOption(event.target.value);
        // switch(event.target.value){
        //     case 'srcfiles':
        //     setDownloadSrcfiles(true);
        //     setDownloadNonSrcfiles(false);
        //     break;
        //     case 'non_srcfiles':
        //         setDownloadNonSrcfiles(false);
        //         setDownloadSrcfiles(true);
        //         break;
        //     case 'both':
        //         setDownloadNonSrcfiles(true);
        //         setDownloadSrcfiles(true);
        // }
    };
    if (isLoading) return <>Loading...</>;
    const packages: IArchivePackageRetrieve[] = data ? (data as IArchivePackageRetrieve[]) : [];
    return (
        <>
            <DataTable columns={headers} rows={packages} rowIdColumn="id" />
            <Dialog
                open={openDialog}
                onClose={handleDialogClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Data File Summary</DialogTitle>
                <DialogContent>
                    <FormControl>
                        <FormLabel id="demo-radio-buttons-group-label">Download</FormLabel>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            name="radio-buttons-group"
                            defaultValue="both"
                            onChange={handleChange}
                        >
                            <FormControlLabel
                                value="srcfiles"
                                control={<Radio />}
                                label="Data Files"
                            />
                            <FormControlLabel
                                value="non_srcfiles"
                                control={<Radio />}
                                label="Reports and Publication Objects"
                            />
                            <FormControlLabel value="both" control={<Radio />} label="Both" />
                        </RadioGroup>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={handleDownload}>Download</BaseButton>
                    <BaseButton onClick={handleDialogClose}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
            {/* {packageDownload && (
                <PackageDownload id={packageId} archiveAttachmentId={packageAttachmentId} />
            )} */}
        </>
    );
}
