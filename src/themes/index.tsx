import { createTheme } from '@mui/material';
import './styles.scss';

const theme = createTheme({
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
        }
    }
});

export default theme;
