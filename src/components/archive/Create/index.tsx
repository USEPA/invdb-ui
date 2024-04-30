import Loading from '@/components/Loading';
import BaseButton from '@/components/base/Button';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IArchiveCreateObject } from '@/models/IArchiveCreateObject';
import { archiveService } from '@/services/archiveService';
import { useMutation } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import PublicationSummary from '../PublicationSummary';
import ReportSummary from '../ReportSummary';
import SourceFileSummary from '../SourceFileSummary';
import CreateDialog from './CreateDialog';
import DisappearingAlert from '@/components/DisappearingAlert';

export default function Create() {
    const { usecase, year } = useYearUsecase();
    const selectedObjects = useRef<IArchiveCreateObject[]>([]);
    const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
    const [isDisabled, setDisabled] = useState(false);
    const [message, setMessage] = useState('');
    const [alertType, setAlertType] = useState('');
    const createArchive = useMutation({
        mutationFn: async () =>
            archiveService().createArchive(usecase.id, year, selectedObjects.current),
        onSuccess: (data) => {
            // setVersionId(data);
            // setVersions([]);
            setDisabled(false);
            setMessage('Create Archive successfully');
            setAlertType('success');
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
            setMessage('Create Archive errorred');
            setAlertType('error');
        }
    });
    const handleClick = () => {
        if (selectedObjects.current && selectedObjects.current.length <= 0)
            return alert('Please select atleast one file to archive');
        setCreateDialogOpen(true);
    };
    const handleCreate = () => {
        setCreateDialogOpen(false);
        setDisabled(true);
        createArchive.mutate();
    };
    const queryFunction = (ids: number[]) => archiveService().download(ids);
    return (
        <>
            {isDisabled && <Loading />}
            <br></br>
            <b>
                Data Files (References to relevant Data Files will automatically be included in an
                archive.)
            </b>
            <SourceFileSummary />
            <br></br>
            <b>Reports</b>
            <ReportSummary selectedObjects={selectedObjects} />
            <br></br>
            <b>Publication - Refined Data Tables</b>
            <PublicationSummary selectedObjects={selectedObjects} />
            <BaseButton onClick={handleClick}>Create Archive from Selected</BaseButton>
            {isCreateDialogOpen && (
                <CreateDialog
                    open={isCreateDialogOpen}
                    onCreate={handleCreate}
                    onClose={() => setCreateDialogOpen(false)}
                />
            )}
            <DisappearingAlert message={message} severity={alertType} duration={6000} />
            {/* <FileDownload
                fileIds={[4]}
                queryKeyName="archiveObjects"
                queryFunction={queryFunction}
            /> */}
        </>
    );
}
