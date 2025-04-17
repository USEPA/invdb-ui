import { SourceFileType } from '@/constants/SourceFileType';
import { dateUtil } from '@/utils/dateUtil';

import { GridColDef, GridRenderCellParams } from '@mui/x-data-grid';

export function getTitleHeaders(filetype: string): { title: string; headers: GridColDef[] } {
    let title: string;
    let headers: GridColDef[];
    switch (filetype) {
        case SourceFileType.missing:
            title = 'Missing Data Files';
            headers = [
                {
                    field: 'sourceName',
                    headerName: 'Source Name',
                    flex: 0.5
                },
                {
                    field: 'sectorName',
                    headerName: 'Sector',
                    flex: 0.5
                }
            ];
            break;
        case SourceFileType.error:
        case SourceFileType.noerror:
            title =
                SourceFileType.error === filetype
                    ? 'Loaded with Errors Data Files'
                    : 'Loaded (No Errors) Data Files';
            headers = [
                {
                    field: 'sourceName',
                    headerName: 'Source Name',
                    flex: 0.5
                },
                {
                    field: 'sectorName',
                    headerName: 'Sector',
                    flex: 0.5
                },
                {
                    field: 'lastUploadDate',
                    headerName: 'Loaded',
                    flex: 0.5,
                    renderCell: (params: GridRenderCellParams<any, string>) => {
                        if (params.value == null) {
                            return '';
                        }
                        return `${dateUtil().formatDate(params.value)}  ${
                            params.row.lastUploadBy ? '(' + params.row.lastUploadBy + ')' : ''
                        }`;
                    }
                },
                {
                    field: 'filename',
                    headerName: 'Data File Name',
                    flex: 0.5
                }
            ];
            break;
        default:
            title = '';
            headers = [];
    }
    return { title: title, headers: headers };
}
