import { FileUpload } from '@/components/FileUpload';
import { useState, useContext, useEffect } from 'react';
import { validateDataFile } from './validate';
import { FileError } from '@/models/FileError';
import { checkFileSize } from '@/utils/checkFileSize';
import { useQuery } from '@tanstack/react-query';
import { dimService } from '@/services/dimService';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ILayer } from '@/models/ILayer';

export default function UploadDataFile() {
    const context = useContext(YearUsecaseContext);
    const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
    const sourceNames: string[] = [];
    const { isLoading, data } = useQuery({
        queryKey: ['sourceNames', context.usecase.id],
        queryFn: () => dimService().getSourceNamesByLayer(context.usecase.id)
    });
    useEffect(() => {
        if (!isLoading && data) {
            sourceNames.splice(0);
            sourceNames.push(...(data as ILayer[]).map((srcName) => srcName.name));
        }
    }, [isLoading, data]);
    const handleDrop = async (files: File[]) => {
        const fileSizeError = checkFileSize(files);
        if (fileSizeError) {
            alert(fileSizeError);
            return;
        }
        const fileErrors: FileError[] = [];
        files.forEach(async (file) => {
            // Process the uploaded files.
            console.log('sourcenames: ', sourceNames);
            const errors = await validateDataFile(file, sourceNames);
            if (errors.length > 0) {
                fileErrors.push(new FileError(file.name, errors));
            } else {
                alert('success');
            }
        });
        // setUploadedFiles(files);
    };
    return (
        <>
            <FileUpload onDrop={handleDrop} />
            <div>
                <h2>Uploaded Files</h2>
                <ul>
                    {uploadedFiles.map((file) => (
                        <li key={file.name}>{file.name}</li>
                    ))}
                </ul>
            </div>
        </>
    );
}
