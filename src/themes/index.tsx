import { createTheme } from '@mui/material';
import './styles.scss';

const theme = createTheme({
    breakpoints: {
        values: {
            xs: 0,
            sm: 600,
            md: 960,
            lg: 1280,
            xl: 1920
        }
    },
    spacing: 4,
    components: {
        MuiButton: {
            defaultProps: {
                size: 'small' // Set default button size to small
            }
        },
        MuiToggleButton: {
            defaultProps: {
                size: 'small' // Set default size to small
            }
        },
        MuiContainer: {
            styleOverrides: {
                root: {
                    maxWidth: '100vw !important',
                    '@media (min-width: 1920px)': {
                        maxWidth: '80vw !important'
                    }
                }
            }
        }
    }
});

export default theme;
