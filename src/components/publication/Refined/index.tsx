import Loading from '@/components/Loading';
import DataTable from '@/components/base/DataTable';
import { PUBFILE_HEADERS } from '@/constants/PubFileHeaders';
import { QUERY_KEY } from '@/constants/QueryKey';
import { usePublication } from '@/context/PublicationContext';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import { publicationService } from '@/services/publicationService';
import { formatDate } from '@/utils/dateUtil';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import JsonView from '../JsonView';
import BaseButton from '@/components/base/Button';

export default function Refined() {
    const { year } = useYearUsecase();
    const queryClient = useQueryClient();
    const { pubObjects, versionId } = usePublication();
    const [isJsonDialogOpen, setJsonDialogOpen] = useState(false);
    const [pubObjId, setPubObjId] = useState(0);
    const [isDisabled, setDisabled] = useState(false);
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
    const handleViewJson = (val: number) => {
        setPubObjId(val);
        setJsonDialogOpen(true);
    };
    const handleButtonClick = (id: number, refineScript: string, tableName: string) => {
        if (refineScript === 'na') {
            const formData = new FormData();
            formData.append('pubObjId', id + '');
            formData.append('refineScript', refineScript);
            formData.append('tableName', `${tableName}_${year}`);
            redactFile.mutate(formData);
        } else {
            alert('Not Implemented. Requires Python script.');
        }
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
            flex: 0.25
        },
        {
            field: 'lastRefinedDate',
            headerName: 'Last Redacted/Refined',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
        },
        {
            field: '',
            headerName: 'Review',
            renderCell: (params: GridRenderCellParams) =>
                params.row.refinedTablename && (
                    <>
                        <Button
                            variant="text"
                            onClick={() => handleViewJson(params.row.pubObjectId)}
                            style={{ textTransform: 'none', paddingLeft: '0px' }}
                        >
                            View
                        </Button>
                    </>
                )
        }
    ];
    return (
        <>
            {isDisabled && <Loading />}
            <Box>
                <Card>
                    <CardContent>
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
                />
            )}
        </>
    );
}
