import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import Loading from '@/components/Loading';
import { QC_ANALYTICS_VIEWER_COLUMNS } from '@/constants/QcAnalyticsViewerColumns';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IQcAnyalyticsData } from '@/models/IQcAnalyticsData';
import { qualityAnalyticsService } from '@/services/qualityAnalyticsService';
import { numberUtil } from '@/utils/numberUtil';
import { reportingYearUtil } from '@/utils/reportingYearUtil';
import { stringUtil } from '@/utils/stringUtil';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';

export default function QcAnalyticsViewerRaw({
    loadRawData,
    sessionId,
    open,
    rawDataKey,
    onClose
}: {
    loadRawData: boolean;
    sessionId: string;
    open: boolean;
    rawDataKey: string;
    onClose: () => void;
}) {
    const { year } = useYearUsecase();
    const [records, setRecords] = useState<IQcAnyalyticsData[]>([]);
    const [columns, setColumns] = useState<GridColDef[]>([]);
    const [pageLoading, setPageLoading] = useState(true);
    const { data, isLoading } = useQuery({
        queryKey: [`${sessionId}-${rawDataKey}`, rawDataKey, sessionId, loadRawData],
        queryFn: ({ queryKey }) =>
            qualityAnalyticsService().getViewerRawData(
                queryKey[1] as string,
                queryKey[2] as string,
                queryKey[3] as boolean
            )
    });
    const { isCompressedYear, extractYearFromKey, isYearKey } = reportingYearUtil();
    useEffect(() => {
        if (!isLoading && data) {
            const qcAnaylyticsData: IQcAnyalyticsData[] = [...data];
            const cols = Object.keys(qcAnaylyticsData[0])
                .map((key) => {
                    if (isYearKey(key)) {
                        const keyYr: number = Number(extractYearFromKey(key));
                        const isHideable: boolean = !isCompressedYear(keyYr, year);
                        return {
                            field: key,
                            headerName: stringUtil().convertToTitleCase(key),
                            renderCell: numberTemplate,
                            hideable: isHideable
                        } as GridColDef;
                    } else {
                        // check if the key is present in columns list to show
                        const col = QC_ANALYTICS_VIEWER_COLUMNS.find((c) => c.name === key);
                        if (col) {
                            return {
                                field: key,
                                headerName: col.label,
                                renderCell: stringTemplate,
                                hideable: col.hideable,
                                hide: col.hideable
                            } as GridColDef;
                        }
                    }
                    return null;
                })
                .filter((col): col is GridColDef => col !== null);
            setRecords(qcAnaylyticsData);
            setColumns(cols);
            setPageLoading(false);
        }
    }, [data, isLoading]);
    const numberTemplate = (params: GridRenderCellParams<any, number>) => {
        const rawVal = params.value;
        if (rawVal) {
            return <span title={rawVal + ''}>{numberUtil().roundToDecimalPlace(rawVal, 5)}</span>;
        } else {
            return <span>{rawVal}</span>;
        }
    };
    const stringTemplate = (params: GridRenderCellParams<any, string>) => {
        const val = params.value;
        if (val && val !== 'null') {
            return <span>{val}</span>;
        } else {
            return <span></span>;
        }
    };
    return (
        <>
            {pageLoading ? (
                <Loading />
            ) : (
                <Dialog
                    open={open}
                    onClose={onClose}
                    aria-labelledby="alert-dialog-title"
                    maxWidth="lg"
                >
                    <DialogTitle id="alert-dialog-title">{rawDataKey}</DialogTitle>
                    <DialogContent>
                        <DataTable columns={columns} rows={records} rowIdColumn="emissions_key" />
                    </DialogContent>
                    <DialogActions>
                        <BaseButton onClick={onClose}>Close</BaseButton>
                    </DialogActions>
                </Dialog>
            )}
        </>
    );
}
