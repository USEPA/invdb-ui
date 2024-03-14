import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';

import { IDimPublicationYear } from '@/models/IDimPublicationYear';
import { IPublicationYear } from '@/models/IPublicationYear';
import { YearDropdown } from '../YearDropdown';
import BaseButton from '../base/Button';

interface YearDialogProps {
    open: boolean;
    year: number | undefined;
    onChangeYear: (value: IPublicationYear) => void;
    onClose: () => void;
}

export default function YearDialog(props: YearDialogProps) {
    const selectedYear: IPublicationYear = {} as IPublicationYear;
    const handleSelectYear = (value: IDimPublicationYear) => {
        selectedYear.pubYearId = value.pubYearId;
        selectedYear.pubYear = value.pubYear;
    };
    return (
        <Dialog open={props.open} onClose={() => props.onClose()}>
            <DialogContent>
                <DialogContentText id="alert-dialog-description">
                    At this time, the expected/defualt year to be working in is {props.year}. You
                    can choose to review and/or work in another year below.
                </DialogContentText>
                <YearDropdown
                    onSelectYear={(value: IDimPublicationYear) => handleSelectYear(value)}
                    currentYear={props.year}
                />
            </DialogContent>
            <DialogActions>
                <BaseButton onClick={() => props.onChangeYear(selectedYear)}>
                    Change Year
                </BaseButton>
            </DialogActions>
        </Dialog>
    );
}
