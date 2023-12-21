import { Box, Card, CardContent, Grid } from '@mui/material';
import FileUpload from '@/components/common/FileUpload';
import SourceFileDisplay from '@/components/sourceFile/Display';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { useContext } from 'react';

export default function SourceFile() {
    const context = useContext(YearUsecaseContext);
    return (
        <>
            <Grid container spacing={2}>
                <Grid xs={6}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Upload Data Files</h4>
                                <FileUpload
                                    fileType="sourcefile"
                                    key={context.usecase.name + '::' + context.year}
                                />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                <Grid xs={6}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Process Data Files (ETL)</h4>
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                <Grid xs={12}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Uploaded Data Files</h4>
                                <SourceFileDisplay />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
}
