import DisappearingAlert from '@/components/DisappearingAlert';
import Loading from '@/components/Loading';
import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { AdminItemType } from '@/constants/AdminItemType';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IExcelReport } from '@/models/IExcelReport';
import { adminService } from '@/services/adminService';
import { dimService } from '@/services/dimService';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid2';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import TextField from '@mui/material/TextField';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { AlertType } from '@/constants/AlertType';

export default function AdminExcelReport({ queryEnabled }: { queryEnabled: boolean }) {
    const { usecase, year } = useYearUsecase();
    const { isLoading, refetch } = useQuery({
        queryKey: QUERY_KEY.DIM_EXCEL_REPORT(usecase.id, year),
        queryFn: () => dimService().getExcelReport(usecase.id, year),
        enabled: false
    });
    const [isDisabled, setDisabled] = useState(false);
    const [id, setId] = useState<number>(0);
    const [reportname, setReportname] = useState('');
    const [filename, setFilename] = useState('');
    const [selectedFile, setSelectedFile] = useState<File | null>();
    const [excelReports, setExcelReports] = useState<IExcelReport[]>([]);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');
    const [open, setOpen] = useState(false);
    const queryClient = useQueryClient();
    const deleteItem = useMutation({
        mutationFn: async () => adminService().deleteItem(AdminItemType.excelReport, id),
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            setMessage('Delete Excel Report errored');
            setAlertType('error');
        },
        onSuccess: () => {
            queryClient.invalidateQueries(QUERY_KEY.DIM_EXCEL_REPORT(usecase.id, year));
            refetch().then((res) => {
                setExcelReports(res.data ? (res.data as IExcelReport[]) : []);
            });
            setDisabled(false);
            setMessage('Delete Excel Report successful');
            setAlertType('success');
        }
    });
    const addModifyFiles = useMutation({
        mutationFn: async (formData: FormData) => adminService().modifyExcelReport(formData),
        onSuccess: () => {
            queryClient.invalidateQueries(QUERY_KEY.DIM_EXCEL_REPORT(usecase.id, year));
            refetch().then((res) => {
                setExcelReports(res.data ? (res.data as IExcelReport[]) : []);
            });
            setMessage('Add/Modiy Excel Report successful');
            setAlertType('success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            setMessage('Add/Modiy Excel Report errored');
            setAlertType('error');
        },
        onSettled: () => {
            setDisabled(false);
        }
    });
    useEffect(() => {
        if (queryEnabled) {
            refetch().then((res) => {
                setExcelReports(res.data ? (res.data as IExcelReport[]) : []);
            });
        }
    }, [queryEnabled]);
    const headers: GridColDef[] = [
        {
            field: 'reportName',
            headerName: 'Report',
            flex: 1
        },
        {
            field: 'filename',
            headerName: 'Filename',
            flex: 1
        },
        {
            field: 'id',
            headerName: '',
            flex: 1,
            renderCell: (params: GridRenderCellParams) => (
                <>
                    <BaseButton
                        onClick={() => handleClick(params.row, 'modify')}
                        style={{ textTransform: 'none' }}
                    >
                        Modify
                    </BaseButton>
                    <BaseButton
                        onClick={() => handleClick(params.row, 'delete')}
                        style={{ textTransform: 'none' }}
                    >
                        Delete
                    </BaseButton>
                </>
            )
        }
    ];
    const handleClick = (excelReport: IExcelReport, operation: string) => {
        if (excelReport) {
            setMessage('');
            setAlertType('');
            setId(excelReport.id);
            switch (operation) {
                case 'delete':
                    setDisabled(true);
                    deleteItem.mutate();
                    break;
                case 'modify':
                    setReportname(excelReport.reportName);
                    setFilename(excelReport.filename);
                    setOpen(true);
                    break;
                default:
                    alert('not implemented');
                    break;
            }
        } else {
            alert('Invalid');
        }
    };
    const handleFileSelect = (event) => {
        setSelectedFile(event.target.files[0]);
        setFilename(event.target.files[0].name);
    };
    const handleSave = async () => {
        if (!id && !selectedFile) {
            alert('No file selected!');
            return;
        }
        if (!reportname || !filename) {
            alert('All fields are required');
            return;
        }
        setDisabled(true);
        const formData = new FormData();
        formData.append(
            'file',
            selectedFile ? selectedFile : new Blob([], { type: 'application/stream' })
        );
        formData.append('id', id + '');
        formData.append('reportname', reportname);
        formData.append('filename', filename);
        formData.append('layer', usecase.id + '');
        formData.append('year', year + '');
        addModifyFiles.mutate(formData);
        clearExportReport();
        handleClose();
    };
    const clearExportReport = () => {
        setId(0);
        setReportname('');
        setFilename('');
        setSelectedFile(null);
    };
    const handleClose = () => {
        clearExportReport();
        setOpen(false);
    };
    if (isLoading) return <>Loading...</>;
    return (
        <>
            {isDisabled && <Loading />}
            <DataTable
                key={excelReports.length}
                columns={headers}
                rows={excelReports}
                rowIdColumn="id"
            />

            <BaseButton onClick={() => setOpen(true)} style={{ textTransform: 'none' }}>
                Add
            </BaseButton>
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
            <Dialog
                open={open}
                onClose={handleClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Modify Excel Report</DialogTitle>
                <DialogContent>
                    <Grid container spacing={3} style={{ padding: 20 }}>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Report Name"
                                variant="outlined"
                                value={reportname}
                                size="small"
                                onChange={(event) => setReportname(event.target.value)}
                            />
                        </Grid>
                        <Grid size={{ xs: 8 }}>
                            <TextField
                                fullWidth
                                label="Filename"
                                variant="outlined"
                                value={filename}
                                size="small"
                                onChange={(event) => setFilename(event.target.value)}
                            />
                        </Grid>
                        <Grid size={{ xs: 3 }}>
                            <input
                                accept=".xlsx, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                                style={{ display: 'none' }}
                                id="raised-button-file"
                                type="file"
                                onChange={handleFileSelect}
                            />
                            <label htmlFor="raised-button-file">
                                <BaseButton variant="contained" component="span">
                                    Choose File
                                </BaseButton>
                            </label>
                            {/* {selectedFile && <span>{selectedFile.name}</span>} */}
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={handleSave}>Save Changes</BaseButton>
                    <BaseButton onClick={handleClose}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
