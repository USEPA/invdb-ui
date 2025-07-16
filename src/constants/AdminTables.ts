import DimCategory from '@/components/adminItems/UpdateTable/tables/DimCategory';
import DimFuelType from '@/components/adminItems/UpdateTable/tables/DimFuelType';
import DimGhg from '@/components/adminItems/UpdateTable/tables/DimGhg';
import DimGhgCategory from '@/components/adminItems/UpdateTable/tables/DimGhgCategory';
import DimSector from '@/components/adminItems/UpdateTable/tables/DimSector';
import DimSourceName from '@/components/adminItems/UpdateTable/tables/DimSourceName';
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
    },
    {
        tablename: 'DIM_GHG_CATEGORY',
        component: DimGhgCategory
    },
    {
        tablename: 'DIM_GHG',
        component: DimGhg
    },
    {
        tablename: 'DIM_SOURCE_NAME',
        component: DimSourceName
    },
];
