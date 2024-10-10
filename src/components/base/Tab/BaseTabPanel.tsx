import Slide from '@mui/material/Slide';
import Box from '@mui/material/Box';

interface TabPanelProps {
    children?: React.ReactNode;
    index: number;
    value: number;
}

export function BaseTabPanel(props: TabPanelProps) {
    const { children, value, index, ...other } = props;

    return (
        <Slide direction="left" in={value === index} timeout={500}>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flexGrow: 1
                }}
                role="tabpanel"
                hidden={value !== index}
                id={`simple-tabpanel-${index}`}
                aria-labelledby={`simple-tab-${index}`}
                {...other}
            >
                {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
            </div>
        </Slide>
    );
}
