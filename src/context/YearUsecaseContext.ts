import { ILayer } from '@/models/ILayer';
import { createContext, useContext } from 'react';

export const YearUsecaseContext = createContext(
    {} as {
        year: number;
        yearId: number;
        usecase: ILayer;
    }
);

export const useYearUsecase = () => useContext(YearUsecaseContext);
