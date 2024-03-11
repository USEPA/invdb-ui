import { IPublicationObject } from '@/models/IPublicationObject';
import { createContext, useContext } from 'react';

export const PublicationContext = createContext(
    {} as {
        pubObjects: IPublicationObject[];
        versionId: number;
    }
);

export const usePublication = () => useContext(PublicationContext);
