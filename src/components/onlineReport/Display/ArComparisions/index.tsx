import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { BaseTabs } from '@/components/base/Tab';
import { BaseTabPanel } from '@/components/base/Tab/BaseTabPanel';
import { QUERY_KEY } from '@/constants/QueryKey';
import { IDimReport } from '@/models/IDimReport';
import { IOnlineReportArComparison } from '@/models/IOnlineReportArComparison';
import { IReportingYear } from '@/models/IReportingYear';
import { onlineReportService } from '@/services/onlineReportService';
import {
    Box,
    CircularProgress,
    FormControl,
    FormControlLabel,
    FormLabel,
    Radio,
    RadioGroup
} from '@mui/material';
import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { getFormattedValue } from '../EmissionsMMTYr/utils';
import { RenderCellData } from '../RenderCellData';
import { RenderRowTitle } from '../RenderRowTitle';
import { initializeArComparisonRecords } from './utils';
import OnlineReportDownload from '../../Download';
import { constructFlattenedData } from '../util';

export default function ArComparisions({ ...props }: { [key: string]: any }) {
    const selectedReport: IDimReport = props.selectedReport;
    const yearsList: IReportingYear[] = props.yearsList;
    const year: number = props.year;
    const [inProgress, setInProgress] = useState(false);
    const [hasData, setHasData] = useState(false);
    const [selectedArOption, setSelectedArOption] = useState('ar6_gwp');
    const [arComparisonRecords, setArComparisonRecords] = useState<IOnlineReportArComparison[]>(
        () => initializeArComparisonRecords(props.reportRowRecords)
    );
    const [flattenedData, setFlattenedData] = useState<{ [key: string]: any }[]>([]);
    const [activeTab, setActiveTab] = useState(0);
    const [reloadKey, setReloadKey] = useState(0);
    const tabContainerRef = useRef<HTMLDivElement>(null);
    const loadArComparisonData = useQuery({
        queryKey: QUERY_KEY.ONLINE_REPORT_AR_COMPARISION(selectedReport.reportId, selectedArOption),
        queryFn: () =>
            onlineReportService().getArComparisonData(selectedReport.reportId, selectedArOption),
        enabled: false
    });
    const tabNames = ['Emissions MMT/Yr', 'Emission Difference', 'Percentage Difference'];
    // Handle radio button change
    const handleRadioChange = (event) => {
        setSelectedArOption(event.target.value);
    };
    // Get ar comparison data
    const getArCompData = () => {
        setInProgress(true);
        setArComparisonRecords(initializeArComparisonRecords(props.reportRowRecords));
        loadArComparisonData.refetch();
    };
    const generateFlattenedData = (tab: number) => {
        const fltData = constructFlattenedData(
            arComparisonRecords,
            tab === 2 ? 'percentMap' : tab === 1 ? 'differenceMap' : 'emissionsMap'
        );
        setFlattenedData([...fltData]);
    };
    const handleTabChange = (newValue: number) => {
        setActiveTab(newValue);
        // set data of current tab for download
        generateFlattenedData(newValue);
        if (tabContainerRef.current) {
            tabContainerRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    };
    useEffect(() => {
        if (!loadArComparisonData.isLoading && loadArComparisonData.data) {
            loadArComparisonData.data.forEach((d) => {
                const record = arComparisonRecords.find((rr) => rr.reportRowId === d.reportRowId);
                if (record) {
                    record.emissionsMap.set(d.reportOutputYearId + '', d.reportOutputValue);
                    record.differenceMap.set(d.reportOutputYearId + '', d.differenceValue);
                    record.percentMap.set(d.reportOutputYearId + '', d.percentValue);
                }
            });
            setReloadKey((prevKey) => prevKey + 1);
            generateFlattenedData(0); // set data to download for landing tab i.e., tab 0
            setInProgress(false);
            setHasData(true);
        }
    }, [loadArComparisonData.isLoading, loadArComparisonData.data]);
    const headers: GridColDef[] = [
        {
            field: 'rowTitle',
            headerName: selectedReport.reportRowsHeader,
            width: 404,
            sortable: false,
            hideSortIcons: true,
            hideable: false,
            renderCell: RenderRowTitle
        }
    ];
    yearsList.forEach((reportYear) => {
        headers.push({
            field: reportYear.yearId + '',
            headerName: reportYear.year + '',
            width: 66,
            sortable: false,
            disableColumnMenu: true,
            hideable: !((reportYear.year - 1990) % 15 == 0 || reportYear.year > year - 7),
            renderCell: (params: GridRenderCellParams<any, string>) => {
                const valueMap =
                    activeTab === 2
                        ? params.row['percentMap']
                        : activeTab === 1
                        ? params.row['differenceMap']
                        : params.row['emissionsMap'];
                const value = valueMap.get(reportYear.yearId + '');
                const formattedValue = getFormattedValue(value);
                return RenderCellData(params.row, value, formattedValue);
            }
        });
    });
    return (
        <>
            <FormControl component="fieldset">
                <Box ref={tabContainerRef} display="inline-flex" alignItems="center">
                    <FormLabel component="legend" sx={{ marginRight: 2 }}>
                        Select an Option
                    </FormLabel>
                    <RadioGroup
                        row
                        aria-label="options"
                        name="options"
                        value={selectedArOption}
                        onChange={handleRadioChange}
                    >
                        <FormControlLabel
                            value="ar5f_gwp"
                            control={<Radio />}
                            label="AR 5 w Feedback"
                        />
                        <FormControlLabel value="ar6_gwp" control={<Radio />} label="AR 6" />
                    </RadioGroup>
                    <BaseButton
                        style={{ float: 'left' }}
                        variant="contained"
                        color="primary"
                        startIcon={inProgress ? <CircularProgress size={24} /> : null}
                        disabled={inProgress}
                        onClick={getArCompData}
                    >
                        {inProgress ? 'Loading...' : 'Get Comparison Report'}
                    </BaseButton>
                </Box>
            </FormControl>
            {hasData && (
                <>
                    <BaseTabs tabNames={tabNames} value={activeTab} onTabChange={handleTabChange} />
                    <Box style={{ minHeight: '700px' }}>
                        {tabNames.map((tab, index) => (
                            <BaseTabPanel value={activeTab} index={index} key={`${index}`}>
                                <OnlineReportDownload
                                    data={flattenedData}
                                    headers={headers}
                                    downloadFileName={`${props.downloadFileName}_${tab}`}
                                />
                                <DataTable
                                    key={reloadKey}
                                    columns={headers}
                                    rows={arComparisonRecords}
                                    rowIdColumn="reportRowId"
                                    loading={inProgress}
                                    customStyle={{ maxHeight: '700px', overflowY: 'auto' }}
                                />
                            </BaseTabPanel>
                        ))}
                    </Box>
                </>
            )}
        </>
    );
}
