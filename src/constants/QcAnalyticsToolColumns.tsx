export const QC_ANALYTICS_TOOL_COLUMNS: {
    name: string;
    label: string;
    selected: boolean;
    readonly: boolean;
}[] = [
    { name: 'sector', label: 'Sector', selected: true, readonly: true },
    { name: 'subsector', label: 'Subsector', selected: true, readonly: true },
    { name: 'category', label: 'Category', selected: true, readonly: true },
    { name: 'sub_category_fuel_1', label: 'Subcategory 1/Fuel 1', selected: true, readonly: true },
    { name: 'sub_category_2', label: 'Subcategory 2', selected: false, readonly: false },
    { name: 'sub_category_3', label: 'Subcategory 3', selected: false, readonly: false },
    { name: 'fuel2', label: 'Fuel Type 2', selected: false, readonly: false },
    { name: 'carbon_pool', label: 'Carbon Pool', selected: false, readonly: false },
    { name: 'geo_ref', label: 'Geo Ref', selected: false, readonly: false }
];
