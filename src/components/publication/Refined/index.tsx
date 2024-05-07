import Loading from '@/components/Loading';
import BaseButton from '@/components/base/Button';
import DataTable from '@/components/base/DataTable';
import { PUBFILE_HEADERS } from '@/constants/PubFileHeaders';
import { QUERY_KEY } from '@/constants/QueryKey';
import { usePublication } from '@/context/PublicationContext';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { publicationService } from '@/services/publicationService';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Checkbox from '@mui/material/Checkbox';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRef, useState } from 'react';
import JsonView from '../JsonView';
import { CardActions } from '@mui/material';
import PublicationDownload from '../Download';
import { dateUtil } from '@/utils/dateUtil';

const label = { inputProps: { 'aria-label': 'Select Json File' } };

export default function Refined() {
    const { year } = useYearUsecase();
    const queryClient = useQueryClient();
    const { pubObjects, versionId } = usePublication();
    const [isJsonDialogOpen, setJsonDialogOpen] = useState(false);
    const [pubObjId, setPubObjId] = useState(0);
    const [filename, setFilename] = useState('');
    const [isDisabled, setDisabled] = useState(false);
    const downloadAttachmentIds = useRef<number[]>([]);
    const redactFile = useMutation({
        mutationFn: async (formData: FormData) => {
            const resp = await publicationService().executeRefine(formData);
            setDisabled(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: QUERY_KEY.PUB_OBJECTS(versionId)
            });
        }
    });
    const handleViewJson = (val: number, filename: string) => {
        setPubObjId(val);
        setFilename(filename);
        setJsonDialogOpen(true);
    };
    const handleButtonClick = (id: number, refineScript: string, tableName: string) => {
        setDisabled(true);
        const formData = new FormData();
        formData.append('pubObjId', id + '');
        formData.append('refineScript', refineScript);
        formData.append('tableName', `${tableName}_${year}`);
        redactFile.mutate(formData);
    };
    const headers: GridColDef[] = [
        {
            field: 'rowName',
            headerName: 'Unredacted Table Name',
            flex: 0.5
        },
        {
            field: 'rowPrefix',
            headerName: '',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams) => (
                <BaseButton
                    onClick={() =>
                        handleButtonClick(
                            params.row.pubObjectId,
                            params.row.refineButtonScript,
                            `${PUBFILE_HEADERS.get(params.value)?.rowPrefix}_${
                                PUBFILE_HEADERS.get(params.value)?.rowSuffixRefine
                            }`
                        )
                    }
                    variant="contained"
                >
                    {params.row.refineButtonText}
                </BaseButton>
            )
        },
        {
            field: 'refinedTablename',
            headerName: 'Refined Table Name',
            flex: 0.75
        },
        {
            field: 'lastRefinedDate',
            headerName: 'Last Redacted/Refined',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
            }
        },
        {
            field: '',
            headerName: 'Review',
            renderCell: (params: GridRenderCellParams) =>
                params.row.refinedTablename && (
                    <>
                        <BaseButton
                            variant="text"
                            onClick={() =>
                                handleViewJson(params.row.pubObjectId, params.row.refinedTablename)
                            }
                            style={{ textTransform: 'none', paddingLeft: '0px' }}
                        >
                            View
                        </BaseButton>
                    </>
                )
        },
        {
            field: 'pubObjectId',
            headerName: 'Download',
            flex: 0.3,
            renderCell: (params: GridRenderCellParams) =>
                params.row.refinedTablename && (
                    <>
                        <Checkbox
                            {...label}
                            onChange={(event) => handleChange(`${params.value}`, event)}
                        />
                    </>
                )
        }
    ];
    const handleChange = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
        const pubObjId = Number(id);
        if (event.target.checked) {
            downloadAttachmentIds.current.push(pubObjId);
        } else {
            const index = downloadAttachmentIds.current.findIndex((a) => a === pubObjId);
            if (index >= 0) downloadAttachmentIds.current.splice(index, 1);
        }
    };
    return (
        <>
            {isDisabled && <Loading />}
            <Box>
                <Card>
                    <CardActions style={{ justifyContent: 'flex-end' }}>
                        <PublicationDownload ids={downloadAttachmentIds.current} />
                    </CardActions>
                    <CardContent sx={{ padding: 0 }}>
                        <DataTable columns={headers} rows={pubObjects} rowIdColumn="pubObjectId" />
                    </CardContent>
                </Card>
            </Box>
            {isJsonDialogOpen && (
                <JsonView
                    queryFunction={() => publicationService().getPubObjRefinedData(pubObjId)}
                    queryKey={QUERY_KEY.PUB_OBJECT_REFINEDDATA(pubObjId)}
                    open={isJsonDialogOpen}
                    handleClose={() => setJsonDialogOpen(false)}
                    filename={filename}
                />
            )}
        </>
    );
}
