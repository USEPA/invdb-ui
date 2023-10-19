import Select, { SelectChangeEvent } from '@mui/material/Select';
import { yearUsecaseService } from '@/services/yearUsecaseService';
import { useQuery } from '@tanstack/react-query';
import { MenuItem } from '@mui/material';
import { useState } from 'react';
import { IDimPublicationYear } from '@/models/IDimPublicationYear';

export function YearDropdown({
    onSelectYear
}: {
    onSelectYear: (value: IDimPublicationYear) => void;
}) {
    const [selectedOption, setSelectedOption] = useState<IDimPublicationYear | null>(null);
    const { data, isLoading } = useQuery({
        queryKey: ['pubYears'],
        queryFn: () => yearUsecaseService().getAllPubYears()
    });
    const handleChange = (event: SelectChangeEvent) => {
        const selectedValue = Number(event.target.value);
        const newSelectedOption = data.data?.find(
            (year: IDimPublicationYear) => year.pubYearId === selectedValue
        );
        setSelectedOption(newSelectedOption);
        onSelectYear(newSelectedOption);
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
            {data.data?.map((year: IDimPublicationYear) => (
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
