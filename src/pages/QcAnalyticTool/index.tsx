import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { QC_ANALYTIC_TOOL_STEPS } from '@/constants/QcAnalyticToolSteps';

export default function QcAnalyticTool() {
    const steps = QC_ANALYTIC_TOOL_STEPS;
    const [activeStep, setActiveStep] = useState(0);

    const handleNext = () => {
        if (activeStep === steps.length - 1) {
            alert('Generating Table');
            return;
        }
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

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
            <Box sx={{ margin: 4 }}>
                <Typography
                    sx={{
                        mt: 2,
                        mb: 1,
                        fontWeight: 'bold',
                        fontSize: '1.25rem'
                    }}
                >
                    <i>{activeStep + 1}.</i> {steps[activeStep].label}
                </Typography>
                {React.createElement(steps[activeStep].component)}
            </Box>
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
