import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import BaseButton from '@/components/base/Button';
import { useState } from 'react';

export default function DownloadOptionDialog({
    openDialog,
    handleDialogClose,
    handleDownload
}: {
    openDialog: boolean;
    handleDialogClose: () => void;
    handleDownload: (downloadSrcfiles: boolean, downloadNonSrcfiles: boolean) => void;
}) {
    const [downloadSrcfiles, setDownloadSrcfiles] = useState(true);
    const [downloadNonSrcfiles, setDownloadNonSrcfiles] = useState(true);
    const handleChange = (event) => {
        switch (event.target.value) {
            case 'srcfiles':
                setDownloadSrcfiles(true);
                setDownloadNonSrcfiles(false);
                break;
            case 'non_srcfiles':
                setDownloadNonSrcfiles(true);
                setDownloadSrcfiles(false);
                break;
            case 'both':
                setDownloadNonSrcfiles(true);
                setDownloadSrcfiles(true);
        }
    };
    return (
        <>
            <Dialog
                open={openDialog}
                onClose={handleDialogClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Download Archive Package</DialogTitle>
                <DialogContent>
                    <FormControl>
                        <RadioGroup
                            aria-labelledby="demo-radio-buttons-group-label"
                            name="radio-buttons-group"
                            defaultValue="both"
                            onChange={handleChange}
                        >
                            <FormControlLabel
                                value="srcfiles"
                                control={<Radio />}
                                label="Data Files"
                            />
                            <FormControlLabel
                                value="non_srcfiles"
                                control={<Radio />}
                                label="Reports and Publication Objects"
                            />
                            <FormControlLabel value="both" control={<Radio />} label="Both" />
                        </RadioGroup>
                    </FormControl>
                </DialogContent>
                <DialogActions>
                    <BaseButton
                        onClick={() => handleDownload(downloadSrcfiles, downloadNonSrcfiles)}
                    >
                        Download
                    </BaseButton>
                    <BaseButton onClick={handleDialogClose}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
