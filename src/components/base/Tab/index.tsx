import Box from '@mui/material/Box';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import React from 'react';
import './styles.scss';
import { makeStyles } from '@mui/styles';
import { Theme } from '@mui/material/styles';

interface BaseTabsProps {
    tabNames: string[]; // Define a type for the expected props
    value: number; // this now gets the value from the parent
    onTabChange: (newValue: number) => void;
}

// Custom styles for tabs
const useStyles = makeStyles((theme: Theme) => ({
    tabContainer: {
        flexGrow: 1,
        backgroundColor: theme.palette.background.paper,
        display: 'flex',
        height: 224
    },
    tabs: {
        borderRight: `1px solid ${theme.palette.divider}`
    },
    tab: {
        backgroundColor: '#f5f5f5', // non-active tab background
        borderTopLeftRadius: 10,
        borderTopRightRadius: 10,
        marginTop: '2px',
        '&.Mui-selected': {
            // styles for selected tab
            backgroundColor: '#fff', // active tab background
            color: 'black',
            borderTop: '2px solid #5b9bd5' // you can change the color to indicate an active tab
        },
        '&:hover': {
            // hover styles
            backgroundColor: '#e8e8e8',
            opacity: 1
        },
        '&.Mui-focusVisible': {
            // focus styles
            backgroundColor: '#d0d0d0'
        }
    }
}));

export function BaseTabs({ tabNames, value, onTabChange }: BaseTabsProps) {
    const handleChange = (event: React.SyntheticEvent, newValue: number) => {
        onTabChange(newValue);
    };
    const classes = useStyles();
    return (
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={value} onChange={handleChange} className={classes.tabs}>
                {tabNames.map((tabName, index) => (
                    <Tab key={index} label={tabName} className={classes.tab} />
                ))}
            </Tabs>
        </Box>
    );
}
