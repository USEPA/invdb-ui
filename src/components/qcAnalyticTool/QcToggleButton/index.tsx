import { useEffect, useState } from "react";
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';

const ACCENT_COLOR = "#3275a7"; //#6c63ff // or the purple from the pdf
const BASE_COLOR = "white";

const QcToggleButton = ({
    onToggled,
    options,
    initialAlignment,
    allowNoneSelected,
    disabled
}: {
    onToggled: (event: React.MouseEvent<HTMLElement>, valueToggled: string) => void,
    options: string;
    initialAlignment?: string;
    allowNoneSelected?: boolean; // if true, allows all buttons to not be selected
    disabled?: boolean;
}) => {

    const [alignment, setAlignment] = useState(initialAlignment || options.split(",")[0]);

    useEffect(() => {
        if (initialAlignment) {
            setAlignment(initialAlignment);
        }
    }, [initialAlignment]);

    const handleToggleChange = (
        event: React.MouseEvent<HTMLElement>,
        newAlignment: string,
    ) => {
        if (allowNoneSelected || newAlignment !== null) {
            setAlignment(newAlignment);
            onToggled(event, newAlignment);
        }
    };

    const buttonNames = options.split(",");

    return <ToggleButtonGroup
        color="primary"
        value={alignment}
        exclusive
        onChange={handleToggleChange}
        //aria-label="Recalculations"
        disabled={disabled}
        title={disabled ? "Disabled" : ""}
        sx={{
            pointerEvents: "auto", cursor: "pointer",
            border: '1px solid #ccc',
            borderRadius: '8px',
            overflow: 'hidden',
            backgroundColor: ACCENT_COLOR,
            '& .MuiToggleButton-root': {
                textTransform: 'capitalize',
                padding: '2px 14px',
                fontSize: '14px',
                fontWeight: 500,
                border: 'none',
                color: BASE_COLOR, // Inactive text color
                '&.Mui-selected': {
                    backgroundColor: BASE_COLOR,
                    color: ACCENT_COLOR,
                    borderRadius: '8px',
                    margin: '2px 2px',
                },
                '&.Mui-selected:hover': {
                    backgroundColor: BASE_COLOR,
                },
                '&.Mui-selected:disabled': {
                    backgroundColor: '#c9c9c9'
                },
                '&:not(.Mui-selected):disabled': {
                    color: 'darkgray'
                }
            }
        }}
>
    {buttonNames.map(name => {
        return <ToggleButton key={name} value={name}>{name}</ToggleButton>
    })}
</ToggleButtonGroup>
};

export default QcToggleButton;
