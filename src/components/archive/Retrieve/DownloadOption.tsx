import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Dialog from '@mui/material/Dialog';
import FormControl from '@mui/material/FormControl';
import FormControlLabel from '@mui/material/FormControlLabel';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import BaseButton from '@/components/base/Button';
import { useEffect, useState } from 'react';
import { IArchivePackageRetrieve } from '@/models/IArchivePackageRetrieve';
import { CircularProgress } from '@mui/material';
import { MdDownload } from 'react-icons/md';
import PackageDownload from '../PackageDownload';
import SourceFileDownload from '@/components/sourceFile/Download';

export default function DownloadOption({
    archivePkg,
    updatePackage
}: {
    archivePkg: IArchivePackageRetrieve;
    updatePackage: (archPkg: IArchivePackageRetrieve) => void;
}) {
    const [downloadOption, setDownloadOption] = useState('both');
    const [downloadSrcfiles, setDownloadSrcfiles] = useState(false);
    const [downloadNonSrcfiles, setDownloadNonSrcfiles] = useState(false);
    const [filesToDownload, setFilesToDownload] = useState(-1);
    const [openDialog, setOpenDialog] = useState(false);
    const handleChange = (event) => {
        setDownloadOption(event.target.value);
    };
    const handleDownload = (srcfileDownload: boolean, nonSrcfileDownload: boolean) => {
        switch (downloadOption) {
            case 'srcfiles':
                setDownloadSrcfiles(true);
                setDownloadNonSrcfiles(false);
                setFilesToDownload(1);
                break;
            case 'non_srcfiles':
                setDownloadNonSrcfiles(true);
                setDownloadSrcfiles(false);
                setFilesToDownload(1);
                break;
            case 'both':
                setDownloadNonSrcfiles(true);
                setDownloadSrcfiles(true);
                setFilesToDownload(2);
        }
        updatePackage({
            ...archivePkg,
            filesToDownload: srcfileDownload && nonSrcfileDownload ? 2 : 1
        } as IArchivePackageRetrieve);
        setOpenDialog(false);
    };
    const handleDownloadComplete = () => {
        setFilesToDownload((prevCount) => prevCount - 1);
    };
    useEffect(() => {
        if (filesToDownload === 0) {
            updatePackage({
                ...archivePkg,
                filesToDownload: 0
            });
        }
    }, [filesToDownload]);
    return (
        <>
            <BaseButton
                variant="text"
                onClick={() => setOpenDialog(true)}
                style={{ textTransform: 'none' }}
                disabled={archivePkg.filesToDownload > 0}
                startIcon={
                    archivePkg.filesToDownload > 0 ? (
                        <CircularProgress size={20} color="inherit" />
                    ) : (
                        ''
                    )
                }
            >
                <MdDownload />
            </BaseButton>
            <Dialog
                open={openDialog}
                onClose={() => setOpenDialog(false)}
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
                            value={downloadOption}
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
                    <BaseButton onClick={() => setOpenDialog(false)}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
            {downloadNonSrcfiles && (
                <PackageDownload
                    attachmentId={archivePkg.archiveAttachmentId}
                    attachmentName={archivePkg.archiveName}
                    onComplete={() => {
                        setDownloadNonSrcfiles(false);
                        handleDownloadComplete();
                    }}
                />
            )}
            {downloadSrcfiles && (
                <SourceFileDownload
                    ids={archivePkg.srcfileAttachmentIds}
                    queryEnabled={true}
                    onComplete={() => {
                        setDownloadSrcfiles(false);
                        handleDownloadComplete();
                    }}
                />
            )}
        </>
    );
}
