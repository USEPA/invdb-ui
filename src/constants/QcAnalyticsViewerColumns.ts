export const QC_ANALYTICS_VIEWER_COLUMNS: {
    name: string;
    label: string;
    hideable: boolean;
}[] = [
    { name: 'sector', label: 'Sector', hideable: false },
    { name: 'subsector', label: 'Subsector', hideable: false },
    { name: 'category', label: 'Category', hideable: false },
    { name: 'sub_category_1', label: 'Subcategory 1', hideable: false },
    { name: 'sub_category_2', label: 'Subcategory 2', hideable: true },
    { name: 'sub_category_3', label: 'Subcategory 3', hideable: true },
    { name: 'sub_category_4', label: 'Subcategory 4', hideable: true },
    { name: 'sub_category_5', label: 'Subcategory 5', hideable: true },
    { name: 'carbon_pool', label: 'Carbon Pool', hideable: true },
    { name: 'fuel1', label: 'Fuel1', hideable: false },
    { name: 'fuel2', label: 'Fuel2', hideable: true },
    { name: 'geo_ref', label: 'GeoRef', hideable: false },
    { name: 'exclude', label: 'Exclude', hideable: true },
    { name: 'crt_code', label: 'CRT Code', hideable: true },
    { name: 'id', label: 'Id', hideable: true },
    { name: 'cbi_activity', label: 'Cbi Activity', hideable: true },
    { name: 'units', label: 'Units', hideable: true },
    { name: 'ghg_category', label: 'Ghg Category', hideable: true },
    { name: 'ghg', label: 'GHG', hideable: false },
    { name: 'gwp', label: 'Gwp', hideable: true }
];
