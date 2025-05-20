import DisappearingAlert from '@/components/DisappearingAlert';
import Loading from '@/components/Loading';
import BaseButton from '@/components/base/Button';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchiveObject } from '@/models/IArchiveObject';
import { IArchiveEventType } from '@/models/IArchiveEventType';
import { archiveService } from '@/services/archiveService';
import { dimService } from '@/services/dimService';
import { dateUtil } from '@/utils/dateUtil';

import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import FormControl from '@mui/material/FormControl';
import Grid from '@mui/material/Grid2';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import { IArchivePackageCreate } from '@/models/IArchivePackageCreate';
import { AlertType } from '@/constants/AlertType';

export default function CreateDialog({
    open,
    onClose,
    selectedObjects
}: {
    open: boolean;
    onClose: () => void;
    selectedObjects: React.RefObject<IArchiveObject[]>;
}) {
    const { year, usecase } = useYearUsecase();
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.DIM_ARCHIVE_EVENT_TYPE(),
        queryFn: () => dimService().getArchiveEventType(usecase.id, year)
    });
    const queryClient = useQueryClient();
    const [eventId, setEventId] = useState(0);
    const [archiveName, setArchiveName] = useState('');
    const [showOtherText, setShowOtherText] = useState(false);
    const [archiveDesc, setArchiveDesc] = useState('');
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState<AlertType>('success');
    const archivePkg = useRef<IArchivePackageCreate>();
    const [packageExists, setPackageExists] = useState(false);
    const [archivePkgId, setArchivePkgId] = useState<number | null>();
    const createArchive = useMutation({
        mutationFn: async () =>
            archiveService().createArchive(usecase.id, year, archivePkg.current),
        onSuccess: () => {
            setDisabled(false);
            setMessage('Create Archive successful');
            setAlertType('success');
            onClose();
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            setMessage('Create Archive errored');
            setAlertType('error');
            onClose();
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.ARCHIVE_PACKAGES(usecase.id, year)
            });
        }
    });
    const handleChange = (et: IArchiveEventType) => {
        setEventId(et.id);
        setArchivePkgId(et.archivePackgeId);
        if (et.name === 'Other') {
            setShowOtherText(true);
            setArchiveName('');
        } else {
            setShowOtherText(false);
            handleArchiveName(et.abbr);
        }
    };
    const handleArchiveName = (abbr: string) => {
        setArchiveName(
            `${year}-${usecase.displayName}_${abbr}_${dateUtil().todayDateFormatted('yyyyMMdd')}`
        );
    };
    const handleCreate = () => {
        if (selectedObjects.current && selectedObjects.current.length > 0) {
            setDisabled(true);
            archivePkg.current = {
                archivePackageId: archivePkgId,
                archiveName: archiveName,
                archiveDesc: archiveDesc,
                eventTypeId: eventId,
                archiveObjects: selectedObjects.current
            };
            createArchive.mutate();
        } else {
            alert('Please select at least one file to archive.');
            onClose();
        }
    };
    if (isLoading) return <CircularProgress />;
    const eventTypes: IArchiveEventType[] = data
        ? data.map((d) => {
              return {
                  id: d.eventTypeId,
                  name: d.eventName,
                  abbr: d.eventAbbr,
                  archivePackgeId: d.archivePackageId
              } as IArchiveEventType;
          })
        : [];
    const handleClick = () => {
        if (archiveName) {
            if (archivePkgId) {
                setPackageExists(true);
            } else {
                handleCreate();
            }
        } else {
            alert('Please enter all the required fields');
        }
    };
    return (
        <>
            {isDisabled && <Loading />}
            <Dialog
                open={open}
                onClose={onClose}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title">Data File Summary</DialogTitle>
                <DialogContent>
                    <Grid container spacing={3} style={{ padding: 20 }}>
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Archive Name (READ ONLY - Populated based on event type selected)"
                                variant="outlined"
                                value={archiveName}
                                disabled={true}
                                size="small"
                            />
                        </Grid>
                        <Grid size={{ xs: 12 }}>
                            <FormControl fullWidth>
                                <InputLabel id="event-type-label">Event Type</InputLabel>
                                <Select
                                    labelId="event-type-label"
                                    value={eventId}
                                    label="Event Type *"
                                >
                                    <MenuItem value="0">-- Select --</MenuItem>
                                    {eventTypes.map((et, index) => (
                                        <MenuItem
                                            value={et.id}
                                            key={index}
                                            aria-label={et.name + ''}
                                            onClick={() => handleChange(et)}
                                        >
                                            {et.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        {showOtherText && (
                            <Grid size={{ xs: 12 }}>
                                <TextField
                                    required
                                    fullWidth
                                    label="Event type abbreviation"
                                    variant="outlined"
                                    size="small"
                                    onBlur={(event) => handleArchiveName(event.target.value)}
                                />
                            </Grid>
                        )}
                        {/* Optional Description */}
                        <Grid size={{ xs: 12 }}>
                            <TextField
                                fullWidth
                                label="Optional Description"
                                variant="outlined"
                                multiline
                                rows={3}
                                onBlur={(event) => setArchiveDesc(event.target.value)}
                            />
                        </Grid>
                    </Grid>
                </DialogContent>
                <DialogActions>
                    <BaseButton onClick={handleClick}>Create Archive</BaseButton>
                    <BaseButton onClick={onClose}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
            {message && (
                <DisappearingAlert message={message} severity={alertType} duration={6000} />
            )}
            <Dialog
                open={packageExists}
                onClose={() => setPackageExists(false)}
                scroll="paper"
                aria-labelledby="alert-dialog-title"
                maxWidth="lg"
                fullWidth
            >
                <DialogTitle id="alert-dialog-title" sx={{ color: 'red' }}>
                    Alert!!
                </DialogTitle>
                <DialogContent>
                    Package already created for this Event Type for today's date for this layer and
                    year. This action will override the existing Package.
                </DialogContent>
                <DialogActions>
                    <BaseButton
                        onClick={() => {
                            setPackageExists(false);
                            handleCreate();
                        }}
                    >
                        Confirm
                    </BaseButton>
                    <BaseButton onClick={() => setPackageExists(false)}>Cancel</BaseButton>
                </DialogActions>
            </Dialog>
        </>
    );
}
