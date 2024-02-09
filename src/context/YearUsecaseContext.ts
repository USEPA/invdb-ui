import { ILayer } from '@/models/ILayer';
import { createContext, useContext } from 'react';

export const YearUsecaseContext = createContext(
    {} as {
        year: number;
        usecase: ILayer;
    }
);

export const useYearUsecase = () => useContext(YearUsecaseContext);
