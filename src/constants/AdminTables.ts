import DimCategory from '@/components/adminItems/UpdateTable/tables/DimCategory';
import DimFuelType from '@/components/adminItems/UpdateTable/tables/DimFuelType';
import DimSector from '@/components/adminItems/UpdateTable/tables/DimSector';
import DimSubsector from '@/components/adminItems/UpdateTable/tables/DimSubsector';
export type AdminTableCompType = () => JSX.Element;

export const ADMIN_TABLES: {
    tablename: string;
    component: AdminTableCompType;
}[] = [
    {
        tablename: 'DIM_SECTOR',
        component: DimSector
    },
    {
        tablename: 'DIM_SUBSECTOR',
        component: DimSubsector
    },
    {
        tablename: 'DIM_CATEGORY',
        component: DimCategory
    },
    {
        tablename: 'DIM_FUEL_TYPE',
        component: DimFuelType
    }
    // {
    //     tablename: 'DIM_GHG',
    //     component: DimSubsector
    // },
    // {
    //     tablename: 'DIM_GHG_CATEGORY',
    //     component: DimSubsector
    // },
    // {
    //     tablename: 'DIM_SOURCE_NAME',
    //     component: DimSubsector
    // }
];
