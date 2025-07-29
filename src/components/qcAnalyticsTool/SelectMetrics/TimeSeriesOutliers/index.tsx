import { IQcAnalyticsFormMetrics } from '@/models/IQcAnalyticsFormMetrics';
import { Typography } from '@mui/material';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Paper from '@mui/material/Paper';
import { useEffect, useState } from 'react';
import QcToggleButton from '../../QcToggleButton';

export default function QcAnalyticMetricsTimeSeriesOutlier({
    metricsForm,
    setMetricsForm
}: {
    metricsForm: IQcAnalyticsFormMetrics;
    setMetricsForm: (form: IQcAnalyticsFormMetrics) => void;
}) {
    const [checked, setChecked] = useState(false);
    const [alignment, setAlignment] = useState('');
    const [yearOptions, setYearOptions] = useState<number[]>([]);
    const [chosenYears, setChosenYears] = useState<number[]>([]);

    useEffect(() => {
        const yrOpts =
            metricsForm.baselineYear > 0
                ? Array.from({ length: 5 }, (_, i) => metricsForm.baselineYear - i - 2).sort()
                : [];
        setChecked(false);
        setAlignment('default');
        setYearOptions(yrOpts);
        setChosenYears([...yrOpts]);
    }, []);

    useEffect(() => {
        setMetricsForm({
            ...metricsForm,
            isTimeSeriersOutliers: checked,
            tsOulierToggle: alignment,
            tsYearsSelected: [...chosenYears]
        });
    }, [checked, chosenYears]);

    const handleCheckbox = (event) => {
        setChecked(event.target.checked);
    };

    const handleToggleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
        setAlignment(newAlignment);
    };

    const selectYear = (year: number) => {
        let newChosenYears;
        if (chosenYears.includes(year)) {
            newChosenYears = chosenYears.filter((y) => y !== year);
        } else {
            newChosenYears = [...chosenYears, year];
        }
        setChosenYears(newChosenYears);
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
                id="panel2-header"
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
                    label="Time Series Outliers (under development)"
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
                            {yearOptions.map((year) => {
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
}
