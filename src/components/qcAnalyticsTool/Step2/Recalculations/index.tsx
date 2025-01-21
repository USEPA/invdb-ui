import { IArchiveYearLayer } from '@/models/IArchiveYearLayer';
import ArchiveObjectSelect from '../../Step1/ArchiveObjectSelect';
import YearLayerSelect from '../../Step1/YearLayerSelect';
import { IDimYearLayer } from '@/models/IDimYearLayer';
import { useEffect, useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import QcToggleButton from '../../QcToggleButton';
import Paper from '@mui/material/Paper';
import { TextField, Typography } from '@mui/material';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import { updateLocalStorage } from '@/constants/QcAnalyticsToolSteps';

// not sure how to easily pull active year/layer from useYearUsecase that we setup in the MainPage
// since QcAnalyticTool is not connected to it like the rest are in routing
const defaultYearLayer = {
    year: new Date().getFullYear() || 2024,
    layer: 1
};

const PARAMETERS = ['Difference', '% Difference'];

const Recalculations = ({
    onSelectionsChanged
}: {
    onSelectionsChanged: (selections: {
        yearLayer: IDimYearLayer;
        archiveObject: IArchiveYearLayer;
    }) => void;
}) => {
    const [checked, setChecked] = useState(false);
    const [alignment, setAlignment] = useState('default');
    const [selectedYearLayer, setSelectedYearLayer] = useState<IDimYearLayer>(defaultYearLayer);
    const [selectedArchiveObject, setSelectedArchiveObject] = useState<IArchiveYearLayer>();
    const [parameter, setParameter] = useState(PARAMETERS[0]);
    const [threshold, setThreshold] = useState(0);

    useEffect(() => {
        const storedCheck = localStorage.getItem('step2RecalculationsCheckbox');
        const storedToggle = localStorage.getItem('step2RecalculationsToggle');
        const storedParam = localStorage.getItem('step2Parameter');
        const storedThreshold = localStorage.getItem('step2Threshold');
        if (storedCheck != null) {
            const loadedCheck = JSON.parse(storedCheck);
            setChecked(loadedCheck);
        }

        if (storedToggle) {
            const loadedToggle = JSON.parse(storedToggle);
            setAlignment(loadedToggle);
        }

        if (storedParam) {
            const loadedParam = JSON.parse(storedParam);
            setParameter(loadedParam);
        }

        if (storedThreshold) {
            const loadedThreshold = JSON.parse(storedThreshold);
            setThreshold(loadedThreshold);
        }
    }, []);

    useEffect(() => {
        if (selectedArchiveObject) {
            console.log(
                'onSelectionsChanged() Step 2 - Recalculations:',
                selectedYearLayer,
                selectedArchiveObject
            );
            onSelectionsChanged({
                yearLayer: selectedYearLayer,
                archiveObject: selectedArchiveObject
            });
        }
    }, [selectedYearLayer, selectedArchiveObject]);

    const handleCheckbox = () => {
        const newCheck = !checked;
        setChecked(newCheck);
        updateLocalStorage('step2RecalculationsCheckbox', newCheck);
    };

    const handleToggleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
        if (newAlignment !== null) {
            setAlignment(newAlignment);
            if (newAlignment === 'specify') {
                setChecked(true);
                updateLocalStorage('step2RecalculationsCheckbox', true);
            }
            updateLocalStorage('step2RecalculationsToggle', newAlignment);
        }
    };

    const handleParameterChange = (event: SelectChangeEvent) => {
        const newParam = event.target.value as string;
        setParameter(newParam);
        updateLocalStorage('step2Parameter', newParam);
    };

    const handleThresholdChange = (e) => {
        const newThreshold = e.target.value;
        setThreshold(newThreshold);
        updateLocalStorage('step2Threshold', newThreshold);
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
                <div style={{ display: 'flex' }}>
                    <Paper style={{ padding: '10px' }} elevation={2}>
                        <Typography
                            variant="h5"
                            align="center"
                            sx={{ fontWeight: 'bold', marginBottom: '4px' }}
                        >
                            Comparator Data
                        </Typography>
                        <div style={{ display: 'flex', paddingBottom: '20px' }}>
                            <YearLayerSelect
                                onSelectYearLayer={(yl) => setSelectedYearLayer(yl)}
                                currentYear={defaultYearLayer.year}
                                currentLayer={defaultYearLayer.layer}
                                storageKey="step2YearLayer"
                            />
                            <div style={{ width: '2em' }} />
                            <ArchiveObjectSelect
                                onSelectArchiveObject={(ao) => setSelectedArchiveObject(ao)}
                                year={selectedYearLayer.year}
                                layer={selectedYearLayer.layer}
                                storageKey="step2Data"
                                styleOverride={{ width: '15em' }}
                            />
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
                                {PARAMETERS.map((param) => {
                                    return (
                                        <MenuItem key={param} value={param}>
                                            {param}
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
                </div>
            </AccordionDetails>
        </Accordion>
    );
};

export default Recalculations;
