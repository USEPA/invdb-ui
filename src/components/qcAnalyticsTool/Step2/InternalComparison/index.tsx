import { IArchiveYearLayer } from '@/models/IArchiveYearLayer';
import { IDimYearLayer } from '@/models/IDimYearLayer';
import { useEffect, useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import QcToggleButton from '../../QcToggleButton';
import { updateLocalStorage } from '@/constants/QcAnalyticToolSteps';

const InternalComparison = ({
    onSelectionsChanged
}: {
    onSelectionsChanged: (selections: {
        yearLayer: IDimYearLayer;
        archiveObject: IArchiveYearLayer;
    }) => void;
}) => {
    const [checked, setChecked] = useState(false);
    const [alignment, setAlignment] = useState('default');

    useEffect(() => {
        const storedCheck = localStorage.getItem('step2InternalComparisonCheckbox');
        const storedToggle = localStorage.getItem('step2InternalComparisonToggle');
        if (storedCheck != null) {
            const loadedCheck = JSON.parse(storedCheck);
            setChecked(loadedCheck);
        }

        if (storedToggle) {
            const loadedToggle = JSON.parse(storedToggle);
            setAlignment(loadedToggle);
        }
    }, []);

    const handleCheckbox = () => {
        const newCheck = !checked;
        setChecked(newCheck);
        updateLocalStorage('step2InternalComparisonCheckbox', newCheck);
    };

    const handleToggleChange = (event: React.MouseEvent<HTMLElement>, newAlignment: string) => {
        if (newAlignment !== null) {
            setAlignment(newAlignment);
            if (newAlignment === 'specify') {
                setChecked(true);
                updateLocalStorage('step2InternalComparisonCheckbox', true);
            }
            updateLocalStorage('step2InternalComparisonToggle', newAlignment);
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
                    label="Internal Comparison with Source"
                />
            </AccordionSummary>
            <AccordionDetails></AccordionDetails>
        </Accordion>
    );
};

export default InternalComparison;
