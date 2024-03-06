import Select, { SelectChangeEvent } from '@mui/material/Select';
import { dimService } from '@/services/dimService';
import { useQuery } from '@tanstack/react-query';
import MenuItem from '@mui/material/MenuItem';
import { useState } from 'react';
import { IDimPublicationYear } from '@/models/IDimPublicationYear';

export function YearDropdown({
    onSelectYear,
    currentYear
}: {
    onSelectYear: (value: IDimPublicationYear) => void;
    currentYear: number | undefined;
}) {
    const [selectedOption, setSelectedOption] = useState<IDimPublicationYear | null>(null);
    const filterYears = (data: IDimPublicationYear[]) => {
        if (currentYear) {
            return data.filter((dimyear: IDimPublicationYear) => dimyear.pubYear < currentYear);
        } else {
            return data;
        }
    };
    const { data, isLoading } = useQuery({
        queryKey: ['pubYears'],
        queryFn: () => dimService().getAllPubYears(),
        select: filterYears
    });

    const handleChange = (event: SelectChangeEvent) => {
        const selectedValue = Number(event.target.value);
        const newSelectedOption = data?.find(
            (year: IDimPublicationYear) => year.pubYearId === selectedValue
        );
        if (newSelectedOption) {
            setSelectedOption(newSelectedOption);
            onSelectYear(newSelectedOption);
        }
    };

    if (isLoading) {
        return <div>...Loading...</div>;
    }
    return (
        <Select
            value={selectedOption ? selectedOption.pubYearId + '' : ''}
            label="Year"
            onChange={handleChange}
            fullWidth
        >
            {data?.map((year: IDimPublicationYear) => (
                <MenuItem
                    value={year.pubYearId}
                    key={year.pubYearId}
                    aria-label={year.pubYear + ''}
                >
                    {year.pubYear}
                </MenuItem>
            ))}
        </Select>
    );
}
