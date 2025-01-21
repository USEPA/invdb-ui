import { IArchiveYearLayer } from '@/models/IArchiveYearLayer';
import { IDimYearLayer } from '@/models/IDimYearLayer';
import { useEffect, useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import QcToggleButton from '../../QcToggleButton';
import Paper from '@mui/material/Paper';
import { Typography } from '@mui/material';
import { updateLocalStorage } from '@/constants/QcAnalyticToolSteps';

// not sure how to easily pull active year/layer from useYearUsecase that we setup in the MainPage
// since QcAnalyticTool is not connected to it like the rest are in routing
const defaultYearLayer = {
    year: new Date().getFullYear() || 2024,
    layer: 1
};

const SELECTABLE_YEARS = Array.from({ length: 5 }, (_, i) => defaultYearLayer.year - i - 1).sort();

const TimeSeriesOutliers = ({
    onSelectionsChanged
}: {
    onSelectionsChanged: (selections: {
        yearLayer: IDimYearLayer;
        archiveObject: IArchiveYearLayer;
    }) => void;
}) => {
    const [checked, setChecked] = useState(false);
    const [alignment, setAlignment] = useState('default');
    const [chosenYears, setChosenYears] = useState<number[]>(SELECTABLE_YEARS);

    useEffect(() => {
        const storedCheck = localStorage.getItem('step2TimeSeriesCheckbox');
        const storedToggle = localStorage.getItem('step2TimeSeriesToggle');
        const storedYears = localStorage.getItem('step2TimeSeriesYears');
        if (storedCheck != null) {
            const loadedCheck = JSON.parse(storedCheck);
            setChecked(loadedCheck);
        }

        if (storedToggle) {
            const loadedToggle = JSON.parse(storedToggle);
            setAlignment(loadedToggle);
        }

        if (storedYears) {
            const loadedYears = JSON.parse(storedYears);
            setChosenYears(loadedYears);
        }
    }, []);

    const handleCheckbox = () => {
        const newCheck = !checked;
        setChecked(newCheck);
        updateLocalStorage('step2TimeSeriesCheckbox', newCheck);
    };

    const handleToggleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
        if (newAlignment !== null) {
            setAlignment(newAlignment);
            if (newAlignment === 'specify') {
                setChecked(true);
                updateLocalStorage('step2TimeSeriesCheckbox', true);
            }
            updateLocalStorage('step2TimeSeriesToggle', newAlignment);
        }
    };

    const selectYear = (year: number) => {
        let newChosenYears;
        if (chosenYears.includes(year)) {
            newChosenYears = chosenYears.filter((y) => y !== year);
        } else {
            newChosenYears = [...chosenYears, year];
        }

        setChosenYears(newChosenYears);
        updateLocalStorage('step2TimeSeriesYears', newChosenYears);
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
                        marginLeft: '7em'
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
                    label="Time Series Outliers"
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
                            Generate for Years:
                        </Typography>
                        <div
                            style={{
                                display: 'flex',
                                paddingBottom: '10px',
                                flexWrap: 'wrap',
                                width: '20em'
                            }}
                        >
                            {SELECTABLE_YEARS.map((year) => {
                                return (
                                    <FormControlLabel
                                        key={year}
                                        sx={{ width: 'fit-content' }}
                                        control={
                                            <Checkbox
                                                checked={chosenYears.includes(year)}
                                                onClick={() => selectYear(year)}
                                            />
                                        }
                                        label={`PY${year}`}
                                    />
                                );
                            })}
                        </div>
                    </Paper>
                </div>
            </AccordionDetails>
        </Accordion>
    );
};

export default TimeSeriesOutliers;
