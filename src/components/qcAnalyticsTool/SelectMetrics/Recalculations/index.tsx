import QcToggleButton from '@/components/qcAnalyticsTool/QcToggleButton';
import RECALC_PARAMS from '@/constants/QcAnalyticsToolRecalcParams';
import { IQcAnalyticsFormBaseline } from '@/models/IQcAnalyticsFormBaseline';
import { IQcAnalyticsFormMetrics } from '@/models/IQcAnalyticsFormMetrics';
import { reportingYearUtil } from '@/utils/reportingYearUtil';
import { Divider, ListItemText, TextField, Typography } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Checkbox from '@mui/material/Checkbox';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Paper from '@mui/material/Paper';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { useEffect, useState } from 'react';
import { MdOutlineWarningAmber } from 'react-icons/md';

export default function QcAnalyticMetricsRecalcs({
    metricsForm,
    setMetricsForm
}: {
    metricsForm: IQcAnalyticsFormMetrics;
    setMetricsForm: (form: IQcAnalyticsFormMetrics) => void;
}) {
    const [checked, setChecked] = useState(false);
    const [alignment, setAlignment] = useState('');
    const [parameter, setParameter] = useState('');
    const [threshold, setThreshold] = useState(0);
    const [selectedYears, setSelectedYears] = useState<number[]>([]);
    const [selectedKey, setSelectedKey] = useState('');
    const [archiveObjectId, setArchiveObjectId] = useState(0);
    const [archiveObjList, setArchiveObjList] = useState<IQcAnalyticsFormBaseline[]>([]);
    const [selectAll, setSelectAll] = useState(false);
    const [compressed, setCompressed] = useState(false);
    const [allYears, setAllYears] = useState<number[]>([]);
    const [compressedYears, setCompressedYears] = useState<number[]>([]);
    useEffect(() => {
        const key = metricsForm.comparatorYearLayerKey ? metricsForm.comparatorYearLayerKey : '';
        const allYrs =
            metricsForm.baselineYear > 0
                ? Array.from({ length: metricsForm.baselineYear - 1990 }, (_, i) => 1990 + i)
                : [];
        const compressedYrs = reportingYearUtil().getCompressedYears(metricsForm.baselineYear);
        setChecked(false);
        setParameter(RECALC_PARAMS[0].name);
        setThreshold(0);
        setSelectedKey(key);
        setArchiveObjectId(0); // you set 0 on intial load because we are looking for Current
        setAlignment('default');
        setArchiveObjList(metricsForm.comparatorOptions ? metricsForm.comparatorOptions[key] : []);
        setAllYears(allYrs);
        setCompressedYears(compressedYrs);
        setCompressed(true);
        setSelectedYears([...compressedYrs]);
    }, []);
    useEffect(() => {
        const archObj =
            archiveObjList && archiveObjList.find((o) => o.archiveObjId === archiveObjectId);
        setMetricsForm({
            ...metricsForm,
            isRecalculations: checked,
            recalsToggle: alignment,
            comparatorYearLayerKey: selectedKey,
            comparatorObjectId: archiveObjectId,
            comparatorPkgAttachmentId: archObj?.archivePkgAttachmentId,
            comparatorObjName: archObj?.archiveObjName,
            threshold: threshold,
            parameter: parameter,
            recalcYearsSelected: [...selectedYears]
        } as IQcAnalyticsFormMetrics);
    }, [selectedKey, archiveObjectId, checked, parameter, threshold, selectedYears]);

    const handleYearLayerChange = (event) => {
        const key = event.target.value;
        setSelectedKey(key);
        setArchiveObjectId(0);
        setArchiveObjList(metricsForm.comparatorOptions ? metricsForm.comparatorOptions[key] : []);
    };
    const handleArchiveObjChange = (event) => {
        setArchiveObjectId(event.target.value);
    };

    const handleCheckbox = (event) => {
        const isChecked = event.target.checked;
        setChecked(isChecked);
        if (isChecked && !selectedKey) {
            setAlignment('specify');
        }
    };
    const handleParameterChange = (event: SelectChangeEvent) => {
        const newParam = event.target.value as string;
        setParameter(newParam);
    };

    const handleThresholdChange = (e) => {
        const newThreshold = e.target.value;
        setThreshold(newThreshold);
    };
    const handleToggleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
        setAlignment(newAlignment);
    };

    const handleChange = (event) => {
        const value = event.target.value;
        setSelectedYears(value);
        setSelectAll(value.length === allYears.length);
        setCompressed(value.every((year) => compressedYears.includes(year)) && value.length > 0);
    };

    const handleSelectAll = (event) => {
        if (selectAll) {
            setSelectedYears([]);
            setSelectAll(false);
            setCompressed(false);
        } else {
            setSelectedYears([...allYears]);
            setSelectAll(true);
            setCompressed(false);
        }
    };

    const handleCompressed = () => {
        if (compressed) {
            setSelectedYears([]);
            setCompressed(false);
            setSelectAll(false);
        } else {
            setSelectedYears(compressedYears);
            setCompressed(true);
            setSelectAll(compressedYears.length === allYears.length);
        }
    };

    return (
        <Accordion expanded={alignment === 'specify'} elevation={0} disableGutters>
            <AccordionSummary
                expandIcon={
                    <QcToggleButton
                        initialAlignment={alignment}
                        onToggled={handleToggleChange}
                        options="default,specify"
                    />
                }
                aria-controls="panel1-content"
                id="panel1-header"
                sx={{
                    justifyContent: 'flex-start',
                    '& .MuiAccordionSummary-content': {
                        flexGrow: 0
                    },
                    '.MuiAccordionSummary-expandIconWrapper': {
                        marginLeft: '9.6em'
                    },
                    '.MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
                        // prevent flipping on toggle
                        transform: 'none'
                    },
                    cursor: 'default !important' // only show pointer when hovering over toggle button
                }}
            >
                <FormControlLabel
                    sx={{ width: 'fit-content' }}
                    control={<Checkbox checked={checked} onClick={handleCheckbox} />}
                    label="Recalculations"
                />
            </AccordionSummary>
            <AccordionDetails>
                {!selectedKey && (
                    <>
                        <MdOutlineWarningAmber fontSize="small" />
                        <span>
                            You have selected baseline data for publication year that has no prior
                            year data to use as the comparator. Please select compartor data set to
                            proceed.
                        </span>
                    </>
                )}
                <div style={{ display: 'flex' }}>
                    <Paper style={{ padding: '10px' }} elevation={2}>
                        <Typography
                            variant="h6"
                            align="center"
                            sx={{ fontWeight: 'bold', marginBottom: '4px' }}
                        >
                            Comparator Data
                        </Typography>
                        <div style={{ display: 'flex', paddingBottom: '20px' }}>
                            <Select
                                value={selectedKey}
                                onChange={handleYearLayerChange}
                                fullWidth
                                displayEmpty
                                sx={{ width: '15em' }}
                            >
                                {metricsForm.comparatorOptions &&
                                    Object.keys(metricsForm.comparatorOptions).map((key, index) => (
                                        <MenuItem key={index} value={key} aria-label={key}>
                                            {key}
                                        </MenuItem>
                                    ))}
                            </Select>
                            <div style={{ width: '2em' }} />
                            <Select
                                value={archiveObjectId}
                                onChange={handleArchiveObjChange}
                                fullWidth
                                displayEmpty
                                sx={{ width: '15em' }}
                            >
                                {archiveObjList?.map((value, index) => (
                                    <MenuItem
                                        key={index}
                                        value={value.archiveObjId}
                                        aria-label={value.displayName}
                                    >
                                        {value.displayName}
                                    </MenuItem>
                                ))}
                            </Select>
                        </div>
                    </Paper>
                    <div
                        style={{
                            justifyContent: 'center',
                            display: 'flex',
                            verticalAlign: 'middle',
                            alignItems: 'center',
                            marginLeft: '3em'
                        }}
                    >
                        <FormControl sx={{ width: '150px' }}>
                            <InputLabel id="param-label">Parameter</InputLabel>
                            <Select
                                labelId="param-label"
                                id="param-selection"
                                value={parameter}
                                label="Parameter"
                                onChange={handleParameterChange}
                            >
                                {RECALC_PARAMS.map((param) => {
                                    return (
                                        <MenuItem key={param.name} value={param.name}>
                                            {param.label}
                                        </MenuItem>
                                    );
                                })}
                            </Select>
                        </FormControl>
                    </div>
                    <div
                        style={{
                            justifyContent: 'center',
                            display: 'flex',
                            verticalAlign: 'middle',
                            alignItems: 'center',
                            marginLeft: '3em'
                        }}
                    >
                        <TextField
                            id="threshold-input"
                            label="Threshold"
                            variant="outlined"
                            value={threshold}
                            size="small"
                            placeholder="Threshold"
                            onChange={handleThresholdChange}
                            type="number"
                            slotProps={{
                                htmlInput: {
                                    style: { height: '10px' }
                                }
                            }}
                            sx={{ width: '150px' }}
                        />
                    </div>
                    <div
                        style={{
                            justifyContent: 'center',
                            display: 'flex',
                            verticalAlign: 'middle',
                            alignItems: 'center',
                            marginLeft: '3em'
                        }}
                    >
                        <FormControl fullWidth>
                            <InputLabel id="year-selector-label">Select Years</InputLabel>
                            <Select
                                labelId="year-selector-label"
                                multiple
                                value={selectedYears}
                                onChange={handleChange}
                                label="Select Years"
                                renderValue={(selected) => selected.join(', ')}
                                sx={{ width: '300px' }}
                            >
                                <MenuItem>
                                    <Checkbox
                                        checked={selectAll}
                                        onChange={handleSelectAll}
                                        indeterminate={
                                            selectedYears.length > 0 &&
                                            selectedYears.length < allYears.length
                                        }
                                    />
                                    <ListItemText primary="All" />
                                </MenuItem>
                                <MenuItem>
                                    <Checkbox checked={compressed} onChange={handleCompressed} />
                                    <ListItemText primary="Compressed" />
                                </MenuItem>
                                <Divider />
                                {allYears.map((year) => (
                                    <MenuItem key={year} value={year}>
                                        <Checkbox checked={selectedYears.indexOf(year) > -1} />
                                        <ListItemText
                                            id={`checkbox-label-${year}`}
                                            primary={year}
                                        />
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </div>
                </div>
            </AccordionDetails>
        </Accordion>
    );
}
