import { IPublicationObject } from '@/models/IPublicationObject';
import { createContext, useContext } from 'react';

export const PublicationContext = createContext(
    {} as {
        pubObjects: IPublicationObject[];
    }
);

export const usePublication = () => useContext(PublicationContext);
