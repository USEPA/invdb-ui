import BaseButton from '@/components/base/Button';
import { IArchiveObject } from '@/models/IArchiveObject';
import { useRef, useState } from 'react';
import PublicationSummary from '../PublicationSummary';
import ReportSummary from '../ReportSummary';
import SourceFileSummary from '../SourceFileSummary';
import CreateDialog from './CreateDialog';

export default function Create() {
    const selectedObjects = useRef<IArchiveObject[]>([]);
    const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
    const handleClick = () => {
        if (selectedObjects.current && selectedObjects.current.length <= 0)
            return alert('Please select atleast one file to archive');
        setCreateDialogOpen(true);
    };
    return (
        <>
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
                    onClose={() => setCreateDialogOpen(false)}
                    selectedObjects={selectedObjects}
                />
            )}
        </>
    );
}
