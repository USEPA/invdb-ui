import { useDropzone } from 'react-dropzone';
import { useCallback } from 'react';
import { Typography } from '@mui/material';

export function FileUpload({ onDrop }) {
    const onDropCallback = useCallback(
        (acceptedFiles) => {
            if (onDrop) {
                onDrop(acceptedFiles);
            }
        },
        [onDrop]
    );

    const { getRootProps, getInputProps } = useDropzone({
        onDrop: onDropCallback,
        accept: {
            'application/octet-stream': ['.xlsx', '.xls'] //, '.csv', '.json']
        }
    });

    return (
        <div {...getRootProps()} style={dropzoneStyles}>
            <input {...getInputProps()} />
            <Typography variant="h6">
                Drag and drop files here, or click to select files.
            </Typography>
            <em>(Only *.xlsx, *.xls, *.csv and *.json files will be accepted)</em>
        </div>
    );
}

const dropzoneStyles = {
    border: '2px dashed #ccc',
    borderRadius: '4px',
    padding: '20px',
    cursor: 'pointer'
};
