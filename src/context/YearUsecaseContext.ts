import { ILayer } from '@/models/ILayer';
import { createContext } from 'react';

export const YearUsecaseContext = createContext(
    {} as {
        year: number | undefined;
        usecase: ILayer;
    }
);
