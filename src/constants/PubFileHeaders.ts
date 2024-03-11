import { IPubFileHeader } from '@/models/IPubFileHeader';

const HEADERS: IPubFileHeader[] = [
    {
        rowPrefix: 'EM_Sta_EconSect',
        rowSuffixPrepare: 'Import',
        rowSuffixRefine: 'Refined',
        headers: [
            { name: 'ViewName', column: 'a' },
            { name: 'Row Number', column: 'b' },
            { name: 'Economic Sector', column: 'c' },
            { name: 'Economic SubSector', column: 'd' },
            { name: 'GHG', column: 'e' },
            { name: 'Y1990', column: 'f' }
        ]
    },
    {
        rowPrefix: 'EM_Sta_Subsector',
        rowSuffixPrepare: 'Import',
        rowSuffixRefine: 'Refined',
        headers: [
            { name: 'ViewName', column: 'a' },
            { name: 'Row Number', column: 'b' },
            { name: 'Source', column: 'c' },
            { name: 'GHG', column: 'd' },
            { name: 'Y1990', column: 'e' }
        ]
    },
    {
        rowPrefix: 'EM_Sta_EconSect_BySt',
        rowSuffixPrepare: 'Import',
        headers: [
            { name: 'Aggregates To', column: 'a' },
            { name: 'Gas', column: 'b' },
            { name: 'Row_Title', column: 'c' },
            { name: 'Aggregation Sign and Factor', column: 'd' },
            { name: 'Formula', column: 'e' },
            { name: 'State', column: 'f' },
            { name: 'Y1990', column: 'g' }
        ]
    },
    {
        rowPrefix: 'EM_Sta_Subsector_BySt',
        rowSuffixPrepare: 'Import',
        headers: [
            { name: 'Aggregates To', column: 'a' },
            { name: 'Gas', column: 'b' },
            { name: 'Row_Title', column: 'c' },
            { name: 'Aggregation Sign and Factor', column: 'd' },
            { name: 'Formula', column: 'e' },
            { name: 'State', column: 'f' },
            { name: 'Y1990', column: 'g' }
        ]
    },
    {
        rowPrefix: 'EM_Nat_EconSect',
        rowSuffixPrepare: 'Import',
        rowSuffixRefine: 'Refined',
        headers: [
            { name: 'ViewName', column: 'a' },
            { name: 'Row Number', column: 'b' },
            { name: 'Economic Sector', column: 'c' },
            { name: 'Economic SubSector', column: 'd' },
            { name: 'GHG', column: 'e' },
            { name: 'Y1990', column: 'f' }
        ]
    },
    {
        rowPrefix: 'EM_Nat_Subsector',
        rowSuffixPrepare: 'Import',
        rowSuffixRefine: 'Refined',
        headers: [
            { name: 'ViewName', column: 'a' },
            { name: 'Row Number', column: 'b' },
            { name: 'Source', column: 'c' },
            { name: 'GHG', column: 'd' },
            { name: 'Y1990', column: 'e' }
        ]
    }
];

export const PUBFILE_HEADERS: Map<string, IPubFileHeader> = new Map(
    HEADERS.map((obj) => [obj.rowPrefix, obj])
);
