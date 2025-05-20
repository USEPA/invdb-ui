import BaseButton from '@/components/base/Button';
import { adminService } from '@/services/adminService';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Grid from '@mui/material/Grid2';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import AdminDimReport from '../../DimReport';
import AdminDimReportRow from '../../DimReportRow';
import Loading from '@/components/Loading';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IDimReportRow } from '@/models/IDimReportRow';
import { AlertType } from '@/constants/AlertType';

export default function ModifyQueryAction({
    isOpen,
    emissionsQcId,
    reportId,
    reportRowId,
    onClose
}: {
    isOpen: boolean;
    emissionsQcId: number;
    reportId: number;
    reportRowId: number;
    onClose: (messageg: string, alertType: AlertType) => void;
}) {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [selectedReportId, setSelectedReportId] = useState<number>(reportId);
    const [selectedReportRowId, setSelectedReportRowId] = useState<number>(reportRowId);
    const [isDisabled, setDisabled] = useState<boolean>(false);
    const updateQuery = useMutation({
        mutationFn: async () =>
            adminService().updateQueryEmissionsQcLoadTarget(emissionsQcId, selectedReportRowId),
        onSuccess: () => {
            onClose('Modify query successful', 'success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            onClose('Modify query errored', 'error');
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.DIM_EMISSIONSQC_LOAD_TARGET(usecase.id, year)
            });
        }
    });
    const handleReportIdChange = (id: number) => {
        setSelectedReportId(id);
        // if (selectedReportRow && selectedReportRow.reportId === selectedReportId) {
        //     setSelectedReportRowId(selectedReportRow.reportRowId);
        // } else {
        //     setSelectedReportRowId(0);
        // }
    };
    const handleReportRowIdChange = (rptRow: IDimReportRow) => {
        setSelectedReportRowId(rptRow.reportRowId);
        // setSelectedReportRow(rptRow);
    };
    const handleSave = () => {
        if (selectedReportRowId) {
            setDisabled(true);
            updateQuery.mutate();
        } else {
            alert('Please choose option.');
        }
    };
    return (
        <>
            {isDisabled && <Loading />}
            <Dialog
                open={isOpen}
                onClose={() => onClose('', '')}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Report Row</DialogTitle>
                <DialogContent>
                    <Grid container spacing={3} style={{ padding: 20 }}>
                        <Grid size={{ xs: 12 }}>
                            <AdminDimReport
                                reportId={selectedReportId}
                                onChange={handleReportIdChange}
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <AdminDimReportRow
                                reportId={selectedReportId}
                                reportRowId={selectedReportRowId}
                                onChange={handleReportRowIdChange}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={handleSave}>Save</BaseButton>
                    <BaseButton onClick={() => onClose('', '')}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
