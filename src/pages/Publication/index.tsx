import ConfirmationDialog from '@/components/ConfirmationDialog';
import { QUERY_KEY } from '@/constants/QueryKey';
import { PublicationContext } from '@/context/PublicationContext';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IPublicationVersion } from '@/models/IPublicationVersion';
import { publicationService } from '@/services/publicationService';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import PublicationVersion from '@/components/publication/Version';
import CircularProgress from '@mui/material/CircularProgress';
import { PubVersion } from '@/constants/PubVersion';
import { IPublicationObject } from '@/models/IPublicationObject';
import PublicationData from '@/components/publication/Data';

export default function Publication() {
    const { usecase, year } = useYearUsecase();
    const location = useLocation();
    const queryClient = useQueryClient();
    const [versionName, setVersionName] = useState('');
    const [versionId, setVersionId] = useState<number>(0);
    const [openConfirmDlg, setOpenConfirmDlg] = useState(false);
    const [versions, setVersions] = useState<IPublicationVersion[]>([]);
    const [isDisabled, setDisabled] = useState(false);
    const version = useRef('');
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.PUB_VERSIONS(usecase.id, year),
        queryFn: () => publicationService().getVersions(usecase.id, year)
    });
    const [pubObjects, setPubObjects] = useState<IPublicationObject[]>([]);
    const addVersion = useMutation({
        mutationFn: async () => publicationService().createVersion(usecase.id, year, versionName),
        onSuccess: () => {
            setDisabled(false);
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    QUERY_KEY.PUB_VERSIONS(usecase.id, year),
                    QUERY_KEY.PUB_OBJECTS(versionId)
                ]
            });
        }
    });
    const handleVersionChange = (versionName: string, versionId: number | undefined) => {
        if (versionId) {
            setVersionName(versionName);
            setVersionId(versionId);
        } else {
            setOpenConfirmDlg(true);
            version.current = versionName;
        }
    };
    const createVersion = () => {
        setOpenConfirmDlg(false);
        setVersionName(version.current);
        addVersion.mutate();
    };
    useEffect(() => {
        if (data) {
            const existingVersions = data as IPublicationVersion[];
            const newVersions: IPublicationVersion[] = existingVersions.map((version, index) => {
                return {
                    ...version,
                    groupHeader: index === 0 ? 'Existing Version(s)' : ''
                };
            });
            let index = -1;
            for (const key in PubVersion) {
                index++;
                const iVersion = existingVersions.findIndex((ev) => ev.versionName === key);
                if (iVersion < 0) {
                    newVersions.push({
                        versionName: key,
                        groupHeader: index === 0 ? 'Create Version(s)' : ''
                    });
                }
            }
            setVersions(newVersions);
        }
    }, [data]);
    if (isLoading) return <div>Loading...</div>;
    return (
        <>
            {isDisabled && (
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
            )}
            <Grid container spacing={2}>
                <Grid xs={6}>
                    <PublicationVersion
                        versions={versions}
                        selectedOption={versionName}
                        handleChange={handleVersionChange}
                    />
                </Grid>
                <Grid xs={12}>{versionName && <PublicationData versionId={versionId} />}</Grid>
            </Grid>
            <ConfirmationDialog
                open={openConfirmDlg}
                onClose={() => setOpenConfirmDlg(false)}
                onConfirm={createVersion}
                dialogTxt="Data for selected version does not exist. Do you want to go ahead and create now?"
            />
        </>
    );
}
