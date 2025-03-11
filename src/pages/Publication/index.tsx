import ConfirmationDialog from '@/components/ConfirmationDialog';
import Loading from '@/components/Loading';
import PublicationData from '@/components/publication/Data';
import PublicationVersion from '@/components/publication/Version';
import { PubVersion } from '@/constants/PubVersion';
import { QUERY_KEY } from '@/constants/QueryKey';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { IPublicationVersion } from '@/models/IPublicationVersion';
import { publicationService } from '@/services/publicationService';
import Grid from '@mui/material/Grid2';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';

export default function Publication() {
    const { usecase, year } = useYearUsecase();
    const queryClient = useQueryClient();
    const [versionName, setVersionName] = useState('');
    const [versionId, setVersionId] = useState<number>(0);
    const [openConfirmDlg, setOpenConfirmDlg] = useState(false);
    const [versions, setVersions] = useState<IPublicationVersion[]>([]);
    const [isDisabled, setDisabled] = useState(false);
    const version = useRef('');
    useEffect(() => {
        setVersionName('');
        setVersionId(0);
        document.title = 'InvDB Publication';
    }, [usecase.id, year]);
    const { isLoading, data } = useQuery({
        queryKey: QUERY_KEY.PUB_VERSIONS(usecase.id, year),
        queryFn: () => publicationService().getVersions(usecase.id, year)
    });
    const addVersion = useMutation({
        mutationFn: async () => publicationService().createVersion(usecase.id, year, versionName),
        onSuccess: (data) => {
            setVersionId(data);
            setVersions([]);
            setDisabled(false);
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.PUB_VERSIONS(usecase.id, year)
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
            const tempVersions: IPublicationVersion[] = [];
            const existingVersions = data as IPublicationVersion[];
            for (const key in PubVersion) {
                const tempVersion = existingVersions.find((ev) => ev.versionName === key);
                if (tempVersion) {
                    tempVersions.push({
                        ...tempVersion
                    });
                } else {
                    tempVersions.push({
                        versionName: key
                    });
                }
            }
            setVersions(tempVersions);
            // const newVersions: IPublicationVersion[] = existingVersions.map((version, index) => {
            //     return {
            //         ...version,
            //         groupHeader: index === 0 ? 'Existing Version(s)' : ''
            //     };
            // });
            // let index = -1;
            // for (const key in PubVersion) {
            //     index++;
            //     const iVersion = existingVersions.findIndex((ev) => ev.versionName === key);
            //     if (iVersion < 0) {
            //         newVersions.push({
            //             versionName: key,
            //             groupHeader: index === 0 ? 'Create Version(s)' : ''
            //         });
            //     }
            // }
            // setVersions(newVersions);
        }
    }, [data]);
    if (isLoading) return <div>Loading...</div>;
    return (
        <>
            {isDisabled && <Loading />}
            <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                    <PublicationVersion
                        versions={versions}
                        selectedOption={versionName}
                        handleChange={handleVersionChange}
                    />
                </Grid>
                <Grid size={{ xs: 12 }}>
                    {versionName && <PublicationData versionId={versionId} />}
                </Grid>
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
