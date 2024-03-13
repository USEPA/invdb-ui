import FileUploadButton from '@/components/FileUploadButton';
import DataTable from '@/components/base/DataTable';
import { QUERY_KEY } from '@/constants/QueryKey';
import { usePublication } from '@/context/PublicationContext';
import { publicationService } from '@/services/publicationService';
import { formatDate } from '@/utils/dateUtil';
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { GridColDef, GridRenderCellParams, GridValueFormatterParams } from '@mui/x-data-grid';
import { QueryKey } from '@tanstack/react-query';
import { validatePubFile } from './validatePubFile';
import Button from '@mui/material/Button';
import { useState } from 'react';
import JsonView from '../JsonView';
import { PUBFILE_HEADERS } from '@/constants/PubFileHeaders';
import { useYearUsecase } from '@/context/YearUsecaseContext';
import BaseButton from '@/components/base/Button';

export default function Unredacted() {
    const { year } = useYearUsecase();
    const { pubObjects, versionId } = usePublication();
    const invalidateQueryKey: QueryKey = QUERY_KEY.PUB_OBJECTS(versionId);
    const queryFunction = (formData: FormData) =>
        publicationService().savePublicationObject(formData);
    const [isJsonDialogOpen, setJsonDialogOpen] = useState(false);
    const [pubObjId, setPubObjId] = useState(0);
    const handleViewJson = (val: number) => {
        setPubObjId(val);
        setJsonDialogOpen(true);
    };
    const handleButtonClick = () => {
        alert('Not Implemented. Requires Python script.');
    };
    const headers: GridColDef[] = [
        {
            field: 'rowPrefix',
            headerName: '',
            flex: 0.25,
            renderCell: (params: GridRenderCellParams) =>
                params.row.prepareButtonScript === 'na' ? (
                    <FileUploadButton
                        buttonName={params.row.prepareButtonText}
                        queryFunction={queryFunction}
                        invalidateQueryKey={invalidateQueryKey}
                        formDataAdditionalParams={[
                            { paramName: 'pubObjId', paramValue: params.row.pubObjectId },
                            {
                                paramName: 'prepareScript',
                                paramValue: params.row.prepareButtonScript
                            },
                            {
                                paramName: 'tableName',
                                paramValue: `${PUBFILE_HEADERS.get(params.value)?.rowPrefix}_${
                                    PUBFILE_HEADERS.get(params.value)?.rowSuffixPrepare
                                }_${year}`
                            }
                        ]}
                        fileValidateFn={(file: File) => validatePubFile(file, params.row.rowPrefix)}
                    />
                ) : (
                    <BaseButton onClick={handleButtonClick} variant="contained">
                        {params.row.prepareButtonText}
                    </BaseButton>
                )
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
                        {params.value}(
                        <Button
                            variant="text"
                            onClick={() => handleViewJson(params.row.pubObjectId)}
                            style={{ textTransform: 'none', paddingLeft: '0px' }}
                        >
                            View
                        </Button>
                        )
                    </>
                )
        },
        {
            field: 'lastImportDate',
            headerName: 'Last Import',
            flex: 0.75,
            valueFormatter: (params: GridValueFormatterParams<string>) => {
                if (params.value == null) {
                    return '';
                }
                return formatDate(params.value);
            }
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
            field: 'refinedTablename',
            headerName: 'Refined Table Name',
            flex: 0.25
        }
    ];
    return (
        <>
            <Box>
                <Card>
                    <CardContent>
                        <DataTable columns={headers} rows={pubObjects} rowIdColumn="pubObjectId" />
                    </CardContent>
                </Card>
            </Box>
            {isJsonDialogOpen && (
                <JsonView
                    queryFunction={() => publicationService().getPubObjRawData(pubObjId)}
                    queryKey={QUERY_KEY.PUB_OBJECT_RAWDATA(pubObjId)}
                    open={isJsonDialogOpen}
                    handleClose={() => setJsonDialogOpen(false)}
                />
            )}
        </>
    );
}
