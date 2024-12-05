import Select, { SelectChangeEvent } from '@mui/material/Select';
import { archiveService } from '@/services/archiveService';
import { useQuery } from '@tanstack/react-query';
import MenuItem from '@mui/material/MenuItem';
import { useEffect, useState } from 'react';
import { IDimYearLayer } from '@/models/IDimYearLayer';

const YearLayerSelect = ({
    onSelectYearLayer,
    currentYear,
    currentLayer
}: {
    onSelectYearLayer: (value: IDimYearLayer) => void;
    currentYear: number;
    currentLayer: number;
}) => {
    const [selectedOption, setSelectedOption] = useState<IDimYearLayer>({ year: currentYear, layer: currentLayer });
    const filterYears = (data: IDimYearLayer[]) => {
        return data;
    };
    const { data: yearLayerData, isLoading: isLoadingYears } = useQuery({
        queryKey: ['yearLayer'],
        queryFn: () => archiveService().getYearLayerCombosThatHaveData(),
        select: filterYears
    });

    useEffect(() => {
        onSelectYearLayer(selectedOption);
    }, [selectedOption]);

    const handleYearLayerChange = (event: SelectChangeEvent) => {
        const selectedValue = event.target.value;
        const selectedYear = parseInt(selectedValue.split("-")[0], 10);
        const selectedLayer = parseInt(selectedValue.split("-")[1], 10);
        const newSelectedOption = yearLayerData?.find(
            (yearLayer: IDimYearLayer) => yearLayer.year === selectedYear && yearLayer.layer === selectedLayer
        );
        if (newSelectedOption) {
            setSelectedOption(newSelectedOption);
            onSelectYearLayer(newSelectedOption);
        }
    };

    if (isLoadingYears) {
        return <div>...Loading...</div>;
    }

    const currentYearLayer = yearLayerData?.find(yearLayer => yearLayer.year === currentYear && yearLayer.layer === currentLayer) || { year: 1000, layer: 1 };

    const layerStr = {
        1: "National",
        2: "State"
    };

    return (
        <Select
            value={selectedOption ? `${selectedOption.year}-${selectedOption.layer}` : `${currentYearLayer.year}-${currentYearLayer.layer}`}
            onChange={handleYearLayerChange}
            fullWidth
            displayEmpty
            sx={{ width: '15em' }}
        >
            {yearLayerData?.map((yearLayer: IDimYearLayer) => (
                <MenuItem
                    value={`${yearLayer.year}-${yearLayer.layer}`}
                    key={`${yearLayer.year}-${yearLayer.layer}`}
                    aria-label={`${yearLayer.year}-${yearLayer.layer}`}
                >
                    {`PY${yearLayer.year} - ${layerStr[yearLayer.layer]}`}
                </MenuItem>
            ))}
        </Select>
    );
};

export default YearLayerSelect;
