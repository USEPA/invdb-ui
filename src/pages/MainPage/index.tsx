import { MainMenu } from '@/components/MainMenu';
import YearDialog from '@/components/YearDialog';
import BaseButton from '@/components/base/Button';
import { PAGE_DETAILS } from '@/constants/PageDetails';
import { YearUsecaseContext } from '@/context/YearUsecaseContext';
import { ILayer } from '@/models/ILayer';
import { IPublicationYear } from '@/models/IPublicationYear';
import { dimService } from '@/services/dimService';
import {
    Box,
    Card,
    CardActions,
    CardContent,
    ToggleButton,
    ToggleButtonGroup
} from '@mui/material';
import Grid from '@mui/material/Grid2';
import { useQuery } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

export default function MainPage() {
    const location = useLocation();
    const page = PAGE_DETAILS.find((p) => p.path === location.pathname);
    const [usecase, setUsecase] = useState({} as ILayer);
    const [defaultYear, setDefaultYear] = useState<number>(0);
    const [defaultYearId, setDefaultYearId] = useState<number>(0);
    const [year, setYear] = useState<number>(0);
    const [yearId, setYearId] = useState<number>(0);
    const [open, setOpen] = useState(false);
    const { getAllUsecases } = dimService();

    const { data, isLoading } = useQuery({
        queryKey: ['useCases'],
        queryFn: getAllUsecases
    });

    const setYearUsecase = (usecase: ILayer) => {
        setUsecase(usecase);
        setDefaultYear(usecase.defaultYear);
        setDefaultYearId(usecase.defaultYearId);
        setYear(year === 0 ? usecase.defaultYear : year); // don't reset to default year every time layer changes
        setYearId(yearId === 0 ? usecase.defaultYearId : yearId);
    };
    const handleUsecaseChange = (_e: React.MouseEvent, newUsecase: ILayer) => {
        if (newUsecase) {
            setYearUsecase(newUsecase);
        }
    };

    // get current year from data
    useEffect(() => {
        if (!isLoading && data && Array.isArray(data)) {
            const stLayer = data?.find((l: ILayer) => l.name === 'state');
            if (stLayer) {
                setYearUsecase(stLayer);
            }
        }
    }, [isLoading, data]);

    const handleClickChange = () => {
        if (defaultYear === year) {
            setOpen(true);
        } else {
            setYear(defaultYear);
            setYearId(defaultYearId);
        }
    };
    const handleChangeYear = (value: IPublicationYear) => {
        setOpen(false);
        if (value.pubYear) {
            setYear(value.pubYear);
            setYearId(value.pubYearId);
        }
    };
    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <>
            <MainMenu
                isMenu={true}
                pageTitle={page && page.details ? page.details.title : 'InvDB'}
            />
            {!page?.details.hideUsecaseLayerGrid === true && (
                <Grid container spacing={2}>
                    <Grid size={{ xs: 6 }}>
                        <Box
                            sx={{
                                backgroundColor: '#3377aa'
                            }}
                        >
                            <Card>
                                <CardContent>
                                    <h4>Year & Use Case</h4>
                                    <Grid container rowSpacing={2}>
                                        <Grid size={{ xs: 4 }}>
                                            <b>Year: </b>
                                        </Grid>
                                        <Grid size={{ xs: 8 }}>{year}</Grid>
                                        <Grid size={{ xs: 4 }}>
                                            <b>Use Case: </b>
                                        </Grid>
                                        <Grid size={{ xs: 8 }}>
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
                                                {data &&
                                                    Array.isArray(data) &&
                                                    data.map((layer: ILayer) => (
                                                        <ToggleButton
                                                            value={layer}
                                                            key={layer.id}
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
                                    <BaseButton size="small" onClick={handleClickChange}>
                                        Change
                                    </BaseButton>
                                    )
                                </CardActions>
                            </Card>
                        </Box>
                    </Grid>
                    <Grid size={{ xs: 6 }}>
                        <div
                            dangerouslySetInnerHTML={{
                                __html:
                                    page && page.details
                                        ? page.details.description
                                        : 'Welcome to InvDB page.'
                            }}
                        />
                    </Grid>
                </Grid>
            )}
            <YearDialog
                year={year}
                open={open}
                onChangeYear={handleChangeYear}
                onClose={() => setOpen(false)}
            />
            <br />
            <br />

            {year && usecase && (
                <YearUsecaseContext.Provider
                    value={{ year: year, usecase: usecase, yearId: yearId }}
                >
                    <Outlet />
                </YearUsecaseContext.Provider>
            )}
        </>
    );
}
