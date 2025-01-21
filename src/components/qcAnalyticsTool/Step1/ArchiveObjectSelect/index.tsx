import Select, { SelectChangeEvent } from '@mui/material/Select';
import { archiveService } from '@/services/archiveService';
import { useQuery } from '@tanstack/react-query';
import MenuItem from '@mui/material/MenuItem';
import { useEffect, useState } from 'react';
import { IArchiveYearLayer } from '@/models/IArchiveYearLayer';
import { updateLocalStorage } from '@/constants/QcAnalyticsToolSteps';

const ArchiveObjectSelect = ({
    onSelectArchiveObject,
    year,
    layer,
    storageKey,
    styleOverride
}: {
    onSelectArchiveObject: (value: IArchiveYearLayer) => void;
    year: number;
    layer: number;
    storageKey?: string;
    styleOverride?: object;
}) => {
    const CURRENT: IArchiveYearLayer = {
        id: -1,
        object_name: 'Current',
        year,
        layer,
        archive_name: 'All'
    };

    const [selectedOption, setSelectedOption] = useState<IArchiveYearLayer>(CURRENT);

    useEffect(() => {
        if (storageKey) {
            const storedData = localStorage.getItem(storageKey);
            if (storedData) {
                const loadedData = JSON.parse(storedData);
                setSelectedOption(loadedData);
            }
        }
    }, []);

    // reset selections back to current when year/layer changes
    useEffect(() => {
        if (archiveData) {
            const optionsToShow = [
                CURRENT,
                ...(archiveData?.filter(
                    (archive) => archive.year === year && archive.layer === layer
                ) || [])
            ];
            const dataExists = optionsToShow.find(
                (obj: IArchiveYearLayer) => obj.object_name === selectedOption.object_name
            );

            if (!dataExists) {
                setSelectedOption(CURRENT);
                onSelectArchiveObject(CURRENT);
                updateLocalStorage(storageKey, CURRENT);
            }
        }
    }, [year, layer]);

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
            updateLocalStorage(storageKey, newSelectedOption);
        }
    };

    if (isLoadingObjects) {
        return <div>...Loading...</div>;
    }

    const objectsToShow = [
        CURRENT,
        ...(archiveData?.filter((archive) => archive.year === year && archive.layer === layer) ||
            [])
    ];

    const renderArchiveData = (obj: IArchiveYearLayer) => {
        let display = 'Current';

        if (obj.object_name !== display) {
            const archiveNameNoYear = obj.archive_name.split('-')[1];
            let split = archiveNameNoYear.split('_');
            const archiveNameStr = `${split[1]} ${split[2]}`;
            const archiveDate = split[3]; // format that later if needed

            split = obj.object_name.split('_');
            const objPrefix = `${split[0]}_${split[1]}_${split[2]}`;
            display = `${objPrefix} from ${archiveNameStr} archive, taken on ${archiveDate}`;
        }

        return (
            <MenuItem value={obj.object_name} key={obj.id} aria-label={obj.object_name}>
                {display}
            </MenuItem>
        );
    };

    return (
        <Select
            value={selectedOption.object_name}
            onChange={handleArchiveObjectChange}
            fullWidth
            displayEmpty
            sx={styleOverride || { width: '35em' }}
        >
            {objectsToShow.map((obj) => renderArchiveData(obj))}
        </Select>
    );
};

export default ArchiveObjectSelect;
