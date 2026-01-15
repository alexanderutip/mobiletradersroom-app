import { useTranslation } from 'shared/lib/i18n';

import { StyledOverlay, StyledMessage } from './styled';

export const CountryBlockOverlay = () => {
    const { t } = useTranslation();

    return (
        <StyledOverlay>
            <StyledMessage>
                {t('countryBlock.serviceUnavailable')}
            </StyledMessage>
        </StyledOverlay>
    );
};
