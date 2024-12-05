import Select, { SelectChangeEvent } from '@mui/material/Select';
import { archiveService } from '@/services/archiveService';
import { useQuery } from '@tanstack/react-query';
import MenuItem from '@mui/material/MenuItem';
import { useEffect, useState } from 'react';
import { IArchiveYearLayer } from '@/models/IArchiveYearLayer';

const ArchiveObjectSelect = ({
    onSelectArchiveObject,
    year,
    layer
}: {
    onSelectArchiveObject: (value: IArchiveYearLayer) => void;
    year: number;
    layer: number;
}) => {
    const CURRENT: IArchiveYearLayer = {
        id: -1,
        object_name: "Current",
        year,
        layer,
        archive_name: "All"
    };

    // reset selections back to current when year/layer changes
    useEffect(() => {
        setSelectedOption(CURRENT);
        onSelectArchiveObject(CURRENT);
    }, [year, layer]);

    const [selectedOption, setSelectedOption] = useState<IArchiveYearLayer>(CURRENT);

    const filterObjects = (data: IArchiveYearLayer[]) => {
        return data;
    };
    const { data: archiveData, isLoading: isLoadingObjects } = useQuery({
        queryKey: ['archiveObject'],
        queryFn: () => archiveService().getQCPrefixObjects(),
        select: filterObjects
    });

    const handleArchiveObjectChange = (event: SelectChangeEvent) => {
        const selectedValue = event.target.value;
        let newSelectedOption: IArchiveYearLayer | undefined;

        if (selectedValue === CURRENT.object_name) {
            newSelectedOption = CURRENT;
        } else {
            newSelectedOption = archiveData?.find(
                (obj: IArchiveYearLayer) => obj.object_name === selectedValue
            );            
        }

        if (newSelectedOption) {
            setSelectedOption(newSelectedOption);
            onSelectArchiveObject(newSelectedOption);
        }
    };

    if (isLoadingObjects) {
        return <div>...Loading...</div>;
    }

    const objectsToShow = [CURRENT, ...(archiveData?.filter(archive => archive.year === year && archive.layer === layer) || [])];

    const renderArchiveData = (obj: IArchiveYearLayer) => {
        let display = "Current";

        if (obj.object_name !== display) {
            const archiveNameNoYear = obj.archive_name.split('-')[1];
            let split = archiveNameNoYear.split('_');
            const archiveNameStr = `${split[1]} ${split[2]}`;
            const archiveDate = split[3]; // format that later if needed

            split = obj.object_name.split('_');
            const objPrefix = `${split[0]}_${split[1]}_${split[2]}`;
            display = `${objPrefix} from ${archiveNameStr} archive, taken on ${archiveDate}`;
        }

        return <MenuItem
            value={obj.object_name}
            key={obj.id}
            aria-label={obj.object_name}>
            {display}
        </MenuItem>
    };

    return (
        <Select
            value={selectedOption.object_name}
            onChange={handleArchiveObjectChange}
            fullWidth
            displayEmpty
            sx={{ width: '35em' }}
        >
            {objectsToShow.map(obj => renderArchiveData(obj))}
        </Select>
    );
};

export default ArchiveObjectSelect;
