import Grid from '@mui/material/Unstable_Grid2'; // Grid version 2
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { ReactNode, useEffect } from 'react';
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { yearUsecaseService } from '@/services/yearUsecaseService';
import { ILayer } from '@/models/ILayer';
import YearDialog from './YearDialog';
import { IPublicationYear } from '@/models/IPublicationYear';

export default function YearUsecase({ children }: { children: ReactNode }) {
    const [usecase, setUsecase] = useState({} as ILayer);
    const [defaultYear, setDefaultYear] = useState<number>();
    const [year, setYear] = useState<number>();
    const [open, setOpen] = useState(false);
    const { getAllUsecases } = yearUsecaseService();

    const { data, isLoading } = useQuery({
        queryKey: ['useCases'],
        queryFn: () => getAllUsecases()
    });

    const setYearUsecase = (usecase: ILayer) => {
        setUsecase(usecase);
        setDefaultYear(usecase.defaultYear);
        setYear(usecase.defaultYear);
    };
    const handleUsecaseChange = (e: React.MouseEvent, newUsecase: ILayer) => {
        setYearUsecase(newUsecase);
    };

    // get current year from data
    useEffect(() => {
        if (!isLoading && data.data) {
            const stLayer = data.data.find((l: ILayer) => l.layerName === 'state');
            if (stLayer) {
                setYearUsecase(stLayer);
            }
        }
    }, [isLoading, data?.data]);

    const handleClickChange = () => {
        if (defaultYear === year) {
            setOpen(true);
        } else {
            setYear(defaultYear);
        }
    };
    const handleChangeYear = (value: IPublicationYear) => {
        setOpen(false);
        setYear(value.pubYear);
    };

    if (isLoading) {
        return <div>...Loading...</div>;
    }

    return (
        <>
            <Grid container spacing={2}>
                <Grid xs={6}>
                    <Box
                        sx={{
                            backgroundColor: '#3377aa'
                        }}
                    >
                        <Card>
                            <CardContent>
                                <h4>Year & Use Case</h4>
                                <Grid container rowSpacing={2}>
                                    <Grid xs={4}>
                                        <b>Year: </b>
                                    </Grid>
                                    <Grid xs={8}>{year}</Grid>
                                    <Grid xs={4}>
                                        <b>Use Case: </b>
                                    </Grid>
                                    <Grid xs={8}>
                                        <ToggleButtonGroup
                                            sx={{
                                                display: 'grid',
                                                gridTemplateColumns: 'auto auto auto auto',
                                                gridGap: '10px',
                                                padding: '10px'
                                            }}
                                            size="small"
                                            orientation="horizontal"
                                            value={usecase}
                                            exclusive
                                            onChange={handleUsecaseChange}
                                        >
                                            {data.data?.map((layer) => (
                                                <ToggleButton
                                                    value={layer}
                                                    key={layer.layerId}
                                                    aria-label={layer.displayName}
                                                >
                                                    {layer.displayName}
                                                </ToggleButton>
                                            ))}
                                        </ToggleButtonGroup>
                                    </Grid>
                                </Grid>
                            </CardContent>
                            <CardActions>
                                {defaultYear === year
                                    ? 'You are working within the expected/default Year'
                                    : 'You are working OUTSIDE the expected/default Year'}{' '}
                                (
                                <Button size="small" onClick={handleClickChange}>
                                    Change
                                </Button>
                                )
                            </CardActions>
                        </Card>
                    </Box>
                </Grid>
                <Grid xs={6}>{children}</Grid>
            </Grid>
            <YearDialog
                year={year}
                open={open}
                onChangeYear={handleChangeYear}
                onClose={() => setOpen(false)}
            />
        </>
    );
}
