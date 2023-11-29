import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { dataFileService } from '@/services/dataFileService';
import CircularProgress from '@mui/material/CircularProgress';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useContext, useEffect } from 'react';

export default function DataFileRevert({
    attachmentId,
    sourceFileId,
    onRevertComplete
}: {
    attachmentId: number;
    sourceFileId: number;
    onRevertComplete: (sDate: string) => void;
}) {
    const queryClient = useQueryClient();
    const context = useContext(YearUsecaseContext);
    const revertAttachment = useMutation({
        mutationFn: async () => {
            const data = await dataFileService().revertAttachment(attachmentId);
            return data;
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({
                queryKey: ['dataFileAttachments', sourceFileId]
            });
            queryClient.invalidateQueries({
                queryKey: ['sourceFiles', context.usecase.id, context.year]
            });
            onRevertComplete(data);
        }
    });
    useEffect(() => {
        revertAttachment.mutate();
    }, []);
    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'rgba(255, 255, 255, 0.7)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                zIndex: 9999
            }}
        >
            <CircularProgress />
        </div>
    );
}
