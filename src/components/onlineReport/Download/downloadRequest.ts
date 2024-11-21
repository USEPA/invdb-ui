import { IOnlineReportDownloadHeaders } from '@/models/IOnlineReportDownloadHeaders';
import { IOnlineReportRowRecord } from '@/models/IOnlineReportRowRecord';
import { GridColDef, GridColumnGroupingModel, GridColumnNode, isLeaf } from '@mui/x-data-grid';

export function constructHeaders(
    headers: GridColDef[],
    columnGroupingModel?: GridColumnGroupingModel
): IOnlineReportDownloadHeaders[] {
    const headersMap = new Map(headers.map((header) => [header.field, header]));

    // Recursive function to process each column node
    const processNode = (node: GridColumnNode) => {
        if (isLeaf(node)) {
            // This is a leaf field
            const column = headersMap.get(node.field);
            if (column) {
                // Process the column and remove it from headersMap
                headersMap.delete(node.field);
                return {
                    field: column.field,
                    headerName: column.headerName ? column.headerName : column.field
                };
            }
            return null;
        } else {
            // This is a subgroup
            const children = node.children?.map(processNode).filter(Boolean) || [];
            return {
                field: node.groupId,
                headerName: node.headerName ? node.headerName : node.groupId,
                children
            };
        }
    };

    const groupedHeaders = columnGroupingModel
        ? columnGroupingModel.map(processNode).filter(Boolean)
        : [];

    const standaloneHeaders = headers
        .filter((header) => headersMap.has(header.field)) // Only pick headers still in headersMap
        .map((header) => ({
            field: header.field,
            headerName: header.headerName ? header.headerName : header.field,
            children: [] // Standalone headers won't have children
        }));

    // todo - need to handle order of columns if standalone headers pop in between groupheaders??
    return [...standaloneHeaders, ...groupedHeaders];
}

export function constructData(reportRowRecords: IOnlineReportRowRecord[], mapField: string) {
    return reportRowRecords.map((r) => {
        const transformedObj: { [key: string]: any } = {
            reportId: r.reportId,
            reportRowId: r.reportRowId,
            rowGroup: r.rowGroup,
            rowSubgroup: r.rowSubgroup,
            rowTitle: r.rowTitle
        };
        if (r[mapField] instanceof Map) {
            r[mapField].forEach((value, key) => {
                transformedObj[key] = value;
            });
        }
        return transformedObj;
    });
}
