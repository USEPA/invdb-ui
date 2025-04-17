import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import BaseJsonTree from '@/components/base/JsonTree';
import { ExcelDownload } from '@/components/qcAnalyticsViewer/ExcelDownload';
import QcAnalyticsViewerNode from '@/components/qcAnalyticsViewer/Node';
import QcAnalyticsS3FilesDownload from '@/components/qcAnalyticsViewer/S3FilesDownload';
import { useAuth } from '@/context/AuthContext';
import { IQcAnalyticsViewer } from '@/models/IQcAnalyticsViewer';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { dateUtil } from '@/utils/dateUtil';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';

export default function QcAnalyticsViewer() {
    const { user } = useAuth();
    let isAdmin = false;
    if (user && user.specialRoles) {
        isAdmin = user.specialRoles.includes('admin');
    }
    const [records, setRecords] = useState<IQcAnalyticsViewer[]>([]);
    const [pageLoading, setPageLoading] = useState<boolean>(false);
    const [openSpecsDialog, setOpenSpecsDialog] = useState<boolean>(false);
    const [recalcYears, setRecalcYears] = useState<string[]>([]);
    const [showViewerNodes, setShowViewerNodes] = useState<boolean>(false);
    const [folderName, setFolderName] = useState<string>('');
    const [specs, setSpecs] = useState<string>('');
    const [isJobRunning, setJobRunning] = useState(false);
    const intervalId = useRef<NodeJS.Timeout>();
    const viewerRefresh = useQuery({
        queryKey: ['qcViewerRefresh'],
        queryFn: () => qualityAnalyticsService().refreshViewer()
    });
    const { data, isLoading } = useQuery({
        queryKey: ['qcViewerRecords'],
        queryFn: () => qualityAnalyticsService().getViewerRecords()
    });
    useEffect(() => {
        if (!isLoading && data) {
            setJobRunning(data.isJobRunning);
            setRecords([...((data.viewerRecords as IQcAnalyticsViewer[]) || [])]);
            setPageLoading(false);
        }
    }, [data, isLoading]);
    useEffect(() => {
        // Set up an interval to fetch data every 15sec
        if (isJobRunning) {
            intervalId.current = setInterval(() => {
                viewerRefresh
                    .refetch()
                    .then((newData) => {
                        console.log('inside refetch');
                        setJobRunning(newData.data.isJobRunning);
                        const viewerRecords = newData.data.viewerRecords;
                        setRecords(() => {
                            const newRecords = records.map((rec) => {
                                const newRec = viewerRecords.find(
                                    (r) => r.viewerId === rec.viewerId
                                );
                                if (newRec) {
                                    return {
                                        ...rec,
                                        recalcJobStatus: newRec.recalcJobStatus,
                                        outlierJobStatus: newRec.outlierJobStatus
                                    };
                                } else {
                                    return rec;
                                }
                            });
                            return newRecords;
                        });
                    })
                    .catch((error) => {
                        // Handle any errors from refetching data
                        console.error(error);
                    });
            }, 15000);
        }
        // Clean up the interval when the component is unmounted or when the condition changes
        return () => clearInterval(intervalId.current);
    }, [isJobRunning]);
    const headers: GridColDef[] = [
        {
            field: 'createdDate',
            headerName: 'Date Run',
            flex: 0.5,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                if (params.value == null) {
                    return '';
                }
                return `${dateUtil().formatDate(params.value)}`;
            }
        },
        {
            field: 'createdBy',
            headerName: 'User',
            flex: 0.25
        },
        {
            field: 'baselineYrLayer',
            headerName: 'Baseline Data Set',
            flex: 0.75,
            renderCell: (params: GridRenderCellParams<any, string>) => {
                return `${params.value} ${params.row.baselineObject}`;
            }
        },
        {
            field: 'descAnalysis',
            headerName: 'Description of Analysis',
            flex: 1.15,
            renderCell: (params: GridRenderCellParams<any, string>) => (
                <>
                    <span>{params.value}</span>
                    <BaseButton
                        onClick={() => handleViewSpecs(params.row.specifications)}
                        style={{ textTransform: 'none' }}
                    >
                        ...
                    </BaseButton>
                </>
            )
        },
        {
            field: '',
            headerName: 'Status of Analysis',
            flex: 1,
            renderCell: (params: GridRenderCellParams<any, string>) => (
                <>
                    {params.row.recalcJobStatus.toLowerCase() != 'na' && (
                        <>
                            <span>Recalculations: {params.row.recalcJobStatus}</span>
                            {params.row.recalcJobStatus.toLowerCase() === 'complete' && (
                                <BaseButton
                                    onClick={() =>
                                        handleViewRecalculations(
                                            params.row.recalcYears,
                                            params.row.folderName
                                        )
                                    }
                                    style={{ textTransform: 'none' }}
                                >
                                    View
                                </BaseButton>
                            )}
                            <br />
                        </>
                    )}
                    {params.row.outlierJobStatus.toLowerCase() != 'na' && (
                        <>
                            <span>Outlier: {params.row.outlierJobStatus}</span>
                            {params.row.outlierJobStatus.toLowerCase() === 'complete' && (
                                <BaseButton
                                    onClick={() =>
                                        handleViewRecalculations(
                                            params.row.recalcYears,
                                            params.row.folderName
                                        )
                                    }
                                    style={{ textTransform: 'none' }}
                                >
                                    View
                                </BaseButton>
                            )}
                        </>
                    )}
                </>
            )
        }
    ];
    if (isAdmin) {
        headers.push({
            field: 'folderNameJson',
            headerName: 'JSONs',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams<any, string>) => (
                <QcAnalyticsS3FilesDownload
                    folderName={params.row.folderName}
                    recalcJobStatus={params.row.recalcJobStatus}
                    outlierJobStatus={params.row.outlierJobStatus}
                    key={params.value}
                />
            )
        });
        headers.push({
            field: 'folderNameExcel',
            headerName: 'Excels',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams<any, string>) => (
                <ExcelDownload folderName={params.row.folderName} key={params.value} />
            )
        });
    }
    const handleViewSpecs = (specifications: string) => {
        setSpecs(specifications);
        setOpenSpecsDialog(true);
    };
    const handleViewRecalculations = (years: string[], folderName: string) => {
        setRecalcYears(years);
        setFolderName(folderName);
        setShowViewerNodes(true);
    };
    if (pageLoading) return <>Loading...</>;
    return (
        <>
            <DataTable
                loading={pageLoading}
                columns={headers}
                rows={records}
                rowIdColumn="viewerId"
            />
            <Dialog
                open={openSpecsDialog}
                onClose={() => setOpenSpecsDialog(false)}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Specifications.json</DialogTitle>
                <DialogContent>
                    <BaseJsonTree data={specs ? JSON.parse(specs) : null} hideRoot={true} />
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={() => setOpenSpecsDialog(false)}>Close</BaseButton>
                </DialogActions>
            </Dialog>
            {showViewerNodes && (
                <Dialog
                    open={showViewerNodes}
                    onClose={() => setShowViewerNodes(false)}
                    scroll="paper"
                    aria-labelledby="alert-dialog-title"
                    maxWidth="lg"
                    fullScreen
                    sx={{
                        '& .MuiDialog-paper': {
                            height: '90vh' // Set full height
                        }
                    }}
                >
                    <DialogTitle id="alert-dialog-title">Recalculations Viewer</DialogTitle>
                    <DialogContent>
                        <BaseButton variant="text" onClick={() => setShowViewerNodes(false)}>
                            Return to Viewer Page
                        </BaseButton>
                        <br />
                        <br />
                        <QcAnalyticsViewerNode recalcYears={recalcYears} folderName={folderName} />
                    </DialogContent>
                    <DialogActions sx={{ justifyContent: 'flex-start' }}>
                        <BaseButton onClick={() => setShowViewerNodes(false)}>
                            Return to Viewer Page
                        </BaseButton>
                    </DialogActions>
                </Dialog>
            )}
        </>
    );
}
