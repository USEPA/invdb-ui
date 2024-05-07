import FileUploadButton from '@/components/FileUploadButton';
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
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { QueryKey, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState } from 'react';
import JsonView from '../JsonView';
import { validatePubFile } from './validatePubFile';
import Loading from '@/components/Loading';
import { CardActions } from '@mui/material';
import { dateUtil } from '@/utils/dateUtil';

export default function Unredacted() {
    const { year } = useYearUsecase();
    const queryClient = useQueryClient();
    const { pubObjects, versionId } = usePublication();
    const invalidateQueryKey: QueryKey = QUERY_KEY.PUB_OBJECTS(versionId);
    const queryFunctionImport = (formData: FormData) =>
        publicationService().importPublicationObject(formData);
    const queryFunctionPrepare = (formData: FormData) =>
        publicationService().preparePublicationObject(formData);
    const [isJsonDialogOpen, setJsonDialogOpen] = useState(false);
    const [pubObjId, setPubObjId] = useState(0);
    const [filename, setFilename] = useState('');
    const [isDisabled, setDisabled] = useState(false);
    const handleViewJson = (val: number, filename: string) => {
        setPubObjId(val);
        setFilename(filename);
        setJsonDialogOpen(true);
    };
    const addFiles = useMutation({
        mutationFn: async (formData: FormData) => {
            const resp = await queryFunctionPrepare(formData);
            setDisabled(false);
            return resp;
        },
        onError: (error) => {
            console.log(error);
            setDisabled(false);
        },
        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: invalidateQueryKey
            });
        }
    });
    const handleButtonClick = (formDataParams: { paramName: string; paramValue: string }[]) => {
        setDisabled(true);
        const formData = new FormData();
        formDataParams?.forEach((param) => {
            formData.append(param.paramName, param.paramValue);
        });
        addFiles.mutate(formData);
    };
    const headers: GridColDef[] = [
        {
            field: 'rowPrefix',
            headerName: '',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams) => {
                const pubObjIdParam = { paramName: 'pubObjId', paramValue: params.row.pubObjectId };
                const tableNameParam = {
                    paramName: 'tableName',
                    paramValue: `${PUBFILE_HEADERS.get(params.value)?.rowPrefix}_${
                        PUBFILE_HEADERS.get(params.value)?.rowSuffixPrepare
                    }_${year}`
                };
                return params.row.prepareButtonScript === 'na' ? (
                    <FileUploadButton
                        buttonName={params.row.prepareButtonText}
                        queryFunction={queryFunctionImport}
                        invalidateQueryKey={invalidateQueryKey}
                        formDataAdditionalParams={[pubObjIdParam, tableNameParam]}
                        fileValidateFn={(file: File) => validatePubFile(file, params.row.rowPrefix)}
                    />
                ) : (
                    <BaseButton
                        onClick={() => handleButtonClick([pubObjIdParam])}
                        variant="contained"
                    >
                        {params.row.prepareButtonText}
                    </BaseButton>
                );
            }
        },
        {
            field: 'rowName',
            headerName: 'Unredacted Table Name',
            flex: 0.5
        },
        {
            field: 'totalRecordsRaw',
            headerName: 'Records',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams) =>
                params.value && (
                    <>
                        {params.value}
                        <BaseButton
                            variant="text"
                            onClick={() =>
                                handleViewJson(params.row.pubObjectId, params.row.rawTablename)
                            }
                            style={{ textTransform: 'none', padding: '0px' }}
                        >
                            ( View )
                        </BaseButton>
                    </>
                )
        },
        {
            field: 'lastImportDate',
            headerName: 'Last Import',
            flex: 0.5,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
            }
        },
        {
            field: 'lastRefinedDate',
            headerName: 'Last Redacted/Refined',
            flex: 0.5,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return dateUtil().formatDate(params.value);
            }
        },
        {
            field: 'refinedTablename',
            headerName: 'Refined Table Name',
            flex: 0.75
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
                    <CardActions></CardActions>
                </Card>
            </Box>
            {isJsonDialogOpen && (
                <JsonView
                    queryFunction={() => publicationService().getPubObjRawData(pubObjId)}
                    queryKey={QUERY_KEY.PUB_OBJECT_RAWDATA(pubObjId)}
                    open={isJsonDialogOpen}
                    handleClose={() => setJsonDialogOpen(false)}
                    filename={filename}
                />
            )}
        </>
    );
}
