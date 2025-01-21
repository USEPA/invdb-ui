import { ISelection } from '@/models/ISelection';

export const handleSelection = (
    value: ISelection,
    sectors: ISelection[],
    subsectors: ISelection[],
    categories: ISelection[],
    isSelected: boolean
) => {
    const ids = value.id.split('-');
    let updatedSectors;
    let updatedSubsectors;
    let updatedCategories;
    if (ids.length === 1) {
        const sectorId = value.id;
        updatedSectors = sectors.map((sector) => {
            if (sector.id === sectorId) {
                return { ...sector, selected: isSelected };
            }
            return sector;
        });
        // deselect or select all related subsectors and categories
        updatedSubsectors = subsectors.map((subsector) => {
            if (subsector.id.startsWith(`${sectorId}-`)) {
                return { ...subsector, selected: isSelected };
            }
            return subsector;
        });
        updatedCategories = categories.map((cat) => {
            if (cat.id.startsWith(`${ids}-`)) {
                return { ...cat, selected: isSelected };
            }
            return cat;
        });
    } else if (ids.length === 2) {
        const subsectorId = value.id;
        updatedSubsectors = subsectors.map((subsector) => {
            if (subsector.id === subsectorId) {
                return { ...subsector, selected: isSelected };
            }
            return subsector;
        });
        // deselect or select all the categories
        updatedCategories = categories.map((cat) => {
            if (cat.id.startsWith(`${subsectorId}-`)) {
                return { ...cat, selected: isSelected };
            }
            return cat;
        });
        // Select of Sector is tricky. We deselect Sector if subsector is deselected
        // but on select of subsector we need to check if all the other subsectors under that sector
        // are selected..then only we can select the Sector
        // Extract the sector ID from subsector ID
        const sectorId = subsectorId.split('-')[0];
        // Find all subsectors for this sector
        const relatedSubsectors = updatedSubsectors.filter((subsector) => {
            return subsector.id.startsWith(`${sectorId}-`);
        });

        // Determine if all subsectors for this sector are selected
        const isEverySubsectorSelected = relatedSubsectors.every((subsector) => subsector.selected);

        // Update the selected state of the sector
        updatedSectors = sectors.map((sector) => {
            if (sector.id === sectorId) {
                return { ...sector, selected: isEverySubsectorSelected };
            }
            return sector;
        });
    } else if (ids.length === 3) {
        const categoryId = value.id;
        updatedCategories = categories.map((cat) => {
            if (cat.id === categoryId) {
                return { ...cat, selected: isSelected };
            }
            return cat;
        });
        // deselect or select subsector
        const subsectorId = `${ids[0]}-${ids[1]}`;
        // Find all subsectors for this sector
        const relatedCategories = updatedCategories.filter((cat) => {
            return cat.id.startsWith(`${subsectorId}-`);
        });
        // Determine if all categories for this subsector are selected
        const isEveryCategorySelected = relatedCategories.every((cat) => cat.selected);
        // Update the selected state of the sector
        updatedSubsectors = subsectors.map((subsector) => {
            if (subsector.id === subsectorId) {
                return { ...subsector, selected: isEveryCategorySelected };
            }
            return subsector;
        });

        //deselect or select sector
        const sectorId = ids[0];
        // Find all subsectors for this sector
        const relatedSubsectors = updatedSubsectors.filter((subsector) => {
            return subsector.id.startsWith(`${sectorId}-`);
        });

        // Determine if all subsectors for this sector are selected
        const isEverySubsectorSelected = relatedSubsectors.every((subsector) => subsector.selected);

        // Update the selected state of the sector
        updatedSectors = sectors.map((sector) => {
            if (sector.id === sectorId) {
                return { ...sector, selected: isEverySubsectorSelected };
            }
            return sector;
        });
    }
    return {
        updatedSectors,
        updatedSubsectors,
        updatedCategories
    };
};
