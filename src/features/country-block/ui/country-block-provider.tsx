import type { ReactNode } from 'react';
import { useCountryBlock } from '../model/use-country-block';
import { CountryBlockOverlay } from './country-block-overlay';

interface CountryBlockProviderProps {
    children: ReactNode;
}

export const CountryBlockProvider = ({ children }: CountryBlockProviderProps) => {
    const { isBlocked } = useCountryBlock();

    if (isBlocked) {
        return <CountryBlockOverlay />;
    }

    return <>{children}</>;
};
