import { Box, CircularProgress, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { JSONTree } from 'react-json-tree';
const customTheme = {
    scheme: 'monokai',
    base00: '#fff',
    // base01: '#f0f0f0', // Lighter background
    // base02: '#e0e0e0', // Selection background
    // base03: '#d0d0d0', // Comments, invisibles, line highlighting
    // base04: '#c0c0c0', // Dark foreground
    // base05: '#b0b0b0', // Default foreground
    // base06: '#a0a0a0', // Lighter foreground
    // base07: '#909090', // Light foreground
    // base08: 'black', // Variables, JSON strings
    base09: '#e52207', // Numbers, booleans, constants, JSON keys
    // base0A: '#303030', // Classes, built-ins
    base0B: '#5e9f69', //$epa-darkest-green, // Strings, inherited classes, regex literals
    // base0C: 'black', // Functions, methods, attribute IDs, headings
    base0D: '#000' // Keywords, storage
    // nestedNodeLabel: {
    //     fontWeight: 'bold',
    //     fontStyle: 'italic'
    // }
};
export default function BaseJsonTree({ data, ...props }: { data: any; [key: string]: any }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredData, setFilteredData] = useState(data);
    const [isLoading, setIsLoading] = useState(false);
    useEffect(() => {
        setIsLoading(true);
        const delayDebounceFn = setTimeout(() => {
            if (searchTerm.trim() === '') {
                setFilteredData(data);
            } else {
                setFilteredData(filterJSON(data, searchTerm.toLowerCase()));
            }
            setIsLoading(false);
        }, 500);
        return () => {
            clearTimeout(delayDebounceFn);
            setIsLoading(false); // Ensure isLoading is set to false when component unmounts
        };
    }, [searchTerm]);
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };
    const highlightText = (text, query) => {
        return text.replace(new RegExp(query, 'gi'), (match) => {
            return `<span style="background-color: yellow;">${match}</span>`;
        });
    };
    const filterJSON = (data, query) => {
        if (Array.isArray(data)) {
            // If it's an array, we need to filter each item
            const filteredArray = data
                .map((item) => filterJSON(item, query))
                .filter((item) => item !== null);
            return filteredArray.length > 0 ? filteredArray : null;
        } else if (typeof data === 'object' && data !== null) {
            let hasMatchingProperty = false;
            const updatedObject = { ...data };
            // If data is an object of array, filter each property
            for (const [key, value] of Object.entries(data)) {
                const filteredValue = filterJSON(value, query);
                if (filteredValue !== null) {
                    updatedObject[key] = filteredValue;
                    hasMatchingProperty = true;
                }
            }
            // If no properties match, return null
            return hasMatchingProperty ? updatedObject : null;
        } else if (
            typeof data === 'string' ||
            typeof data === 'number' ||
            typeof data === 'boolean'
        ) {
            // For primitive types, check if they match the query
            return data.toString().toLowerCase().includes(query)
                ? highlightText(data.toString(), query)
                : null;
        }
        return null;
    };
    const valueRenderer = (raw) => {
        if (typeof raw === 'string' && raw.includes(`<span style="background-color: yellow;">`)) {
            return <span dangerouslySetInnerHTML={{ __html: raw }} />;
        }
        return raw;
    };
    return (
        <Box sx={{ padding: 2 }}>
            <TextField
                label="Search"
                variant="outlined"
                fullWidth
                value={searchTerm}
                onChange={handleSearch}
                sx={{
                    '& .MuiInputBase-root': {
                        padding: '4px 4px'
                    }
                }}
                slotProps={{
                    input: {
                        endAdornment: isLoading && <CircularProgress size={20} />
                    }
                }}
            />
            <Box>
                <JSONTree
                    data={filteredData}
                    valueRenderer={valueRenderer}
                    theme={customTheme}
                    invertTheme={false}
                    {...props}
                />
            </Box>
        </Box>
    );
}
