import { useDropzone } from 'react-dropzone';
import { useCallback } from 'react';
import { Typography } from '@mui/material';

export function FileDropzone({
    onDrop,
    disabled = false
}: {
    onDrop: (files: File[]) => void;
    disabled?: boolean;
}) {
    const onDropCallback = useCallback(
        (acceptedFiles: File[]) => {
            if (onDrop) {
                onDrop(acceptedFiles);
            }
        },
        [onDrop]
    );

    const { getRootProps, getInputProps } = useDropzone({
        disabled: disabled,
        onDrop: onDropCallback,
        accept: {
            'application/octet-stream': ['.xlsx', '.xls'] //, '.csv', '.json']
        }
    });

    return (
        <div {...getRootProps()} style={disabled ? dropzoneStylesDisabled : dropzoneStyles}>
            <input {...getInputProps()} />
            <Typography variant="h6">
                Drag and drop files here, or click to select files.
            </Typography>
            <em>(Only *.xlsx, *.xls files will be accepted)</em>
            {/* , *.csv and *.json */}
        </div>
    );
}

const dropzoneStyles = {
    border: '2px dashed #ccc',
    borderRadius: '4px',
    padding: '20px',
    cursor: 'pointer'
};
const dropzoneStylesDisabled = {
    border: '2px dashed #ccc',
    borderRadius: '4px',
    padding: '20px',
    cursor: 'not-allowed'
};
