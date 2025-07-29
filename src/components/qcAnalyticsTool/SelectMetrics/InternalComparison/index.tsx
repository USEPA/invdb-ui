import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import { useEffect, useState } from 'react';
import QcToggleButton from '../../QcToggleButton';
import { IQcAnalyticsFormMetrics } from '@/models/IQcAnalyticsFormMetrics';

export default function QcAnalyticMetricsInternalComp({
    metricsForm,
    setMetricsForm
}: {
    metricsForm: IQcAnalyticsFormMetrics;
    setMetricsForm: (form: IQcAnalyticsFormMetrics) => void;
}) {
    const [checked, setChecked] = useState(false);
    const [alignment, setAlignment] = useState('');

    useEffect(() => {
        setChecked(false);
        setAlignment('default');
    }, []);
    useEffect(() => {
        setMetricsForm({
            ...metricsForm,
            isInternalComparison: checked
        });
    }, [checked]);

    const handleCheckbox = (event) => {
        setChecked(event.target.checked);
    };

    const handleToggleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
        setAlignment(newAlignment);
    };

    return (
        <Accordion expanded={alignment === 'specify'} elevation={0} disableGutters>
            <AccordionSummary
                expandIcon={
                    <QcToggleButton
                        initialAlignment={alignment}
                        onToggled={handleToggleChange}
                        options="default,specify"
                        disabled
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
                        marginLeft: '1.4em'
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
                    label="Internal Comparison with Source (under development)"
                />
            </AccordionSummary>
            <AccordionDetails></AccordionDetails>
        </Accordion>
    );
}
