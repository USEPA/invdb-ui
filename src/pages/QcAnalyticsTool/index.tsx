import { QC_ANALYTICS_TOOL_STEPS } from '@/constants/QcAnalyticsToolSteps';
import { IQcAnalyticsForm } from '@/models/IQcAnalyticsForm';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Stepper from '@mui/material/Stepper';
import Typography from '@mui/material/Typography';
import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';

type CustomNextLogicFunction = () => void;

export default function QcAnalyticsTool() {
    const navigate = useNavigate();
    const steps = QC_ANALYTICS_TOOL_STEPS;
    const [activeStep, setActiveStep] = useState(0);
    const [qcAnalyticsForm, setQcAnalyticsForm] = useState<IQcAnalyticsForm>({
        metricsForm: {
            baselineYear: 0
        }
    });
    // Initialize an array to hold custom logic functions for each step
    const [customNextLogics, setCustomNextLogics] = useState<CustomNextLogicFunction[]>([]);

    const handleNext = () => {
        let isValid;
        // Execute custom logic for the current step, if it exists
        if (customNextLogics[activeStep]) {
            isValid = customNextLogics[activeStep]();
        }
        if (activeStep === steps.length - 1) {
            alert(
                'Generate table process is initiated. You are going to be directed to Qc Analytics Viewer page where you can check status. On status Complete you will be provided link to view the results.'
            );
            navigate('/qcAnalytics/viewer');
        }
        // Proceed to the next step
        if (isValid) setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };
    // Function that will be called by child components to pass their custom next logic
    const registerCustomNextLogic = useCallback(
        (nextLogic, index) => {
            setCustomNextLogics((prevLogics) => {
                // Clone the array to prevent direct state mutation
                const newLogics = [...prevLogics];
                // Register the custom logic for the active step
                newLogics[index] = nextLogic;
                return newLogics;
            });
        },
        [activeStep]
    );

    return (
        <Box sx={{ width: '100%', marginTop: 4 }}>
            <Stepper activeStep={activeStep}>
                {steps.map((step) => {
                    const stepProps: { completed?: boolean } = {};
                    return (
                        <Step key={step.label} {...stepProps}>
                            <StepLabel>{step.label}</StepLabel>
                        </Step>
                    );
                })}
            </Stepper>
            {steps.map((step, index) => (
                <Box
                    key={step.label}
                    sx={{ display: activeStep === index ? 'block' : 'none', margin: 4 }}
                >
                    <Typography
                        sx={{
                            mt: 2,
                            mb: 1,
                            fontWeight: 'bold',
                            fontSize: '1.25rem'
                        }}
                    >
                        <i>{index + 1}.</i> {step.label}
                    </Typography>
                    {React.createElement(step.component, {
                        stepIndex: index,
                        qcAnalyticsForm: qcAnalyticsForm,
                        setQcAnalyticsForm: setQcAnalyticsForm,
                        registerCustomNextLogic: registerCustomNextLogic
                    })}
                </Box>
            ))}
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                <Button
                    color="inherit"
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    sx={{ mr: 1 }}
                >
                    Back
                </Button>
                <Box sx={{ flex: '1 1 auto' }} />
                <Button onClick={handleNext}>
                    {activeStep === steps.length - 1 ? 'Generate Table' : 'Next'}
                </Button>
            </Box>
        </Box>
    );
}
