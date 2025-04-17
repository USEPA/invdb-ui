import { Box, Card, CardContent } from '@mui/material';
import Grid from '@mui/material/Grid2';
import SourceFileDisplay from '@/components/sourceFile/Display';
import SourceFileUpload from '@/components/sourceFile/Upload';
import { useQuery } from '@tanstack/react-query';
import { QUERY_KEY } from '@/constants/QueryKey';
import { dimService } from '@/services/dimService';
import { ISourceName } from '@/models/ISourceName';
import SourceFileLoad from '@/components/sourceFile/Load';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { useEffect, useState } from 'react';

export default function SourceFile() {
    const { usecase, year } = useYearUsecase();
    const [sourceNames, setSourceNames] = useState<ISourceName[]>([]);
    useEffect(() => {
        document.title = 'InvDB Data Files';
    });
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.SOURCE_NAMES(usecase.id),
        queryFn: () => dimService().getSourceNamesByLayer(usecase.id, year)
    });
    useEffect(() => {
        if (!isLoading) {
            const results = data ? (data as ISourceName[]) : [];
            setSourceNames(
                results.map((r) => {
                    return {
                        id: r.id,
                        name: r.name.trim().toLowerCase(),
                        displayName: r.name.trim()
                    };
                })
            );
        }
    }, [data, isLoading]);
    if (isLoading) return <div>Loading...</div>;
    return (
        <>
            <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Upload Data Files</h4>
                                <SourceFileUpload
                                    key={usecase.name + '::' + year}
                                    sourceNames={sourceNames}
                                />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                <Grid size={{ xs: 6 }}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Process Data Files (ETL)</h4>
                                <SourceFileLoad key={usecase.name + '::' + year} />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
                <Grid size={{ xs: 12 }}>
                    <Box>
                        <Card>
                            <CardContent>
                                <h4>Uploaded Data Files</h4>
                                <SourceFileDisplay sourceNames={sourceNames} />
                            </CardContent>
                        </Card>
                    </Box>
                </Grid>
            </Grid>
        </>
    );
}
