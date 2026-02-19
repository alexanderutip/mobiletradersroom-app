import { useTheme } from 'shared/lib/theme/use-theme';

import {
    StyledLoginLogoContainer,
    StyledLoginLogoBlock,
    StyledLoginLogoImage
} from './styled';

export const LoginLogoContainer = () => {
    const theme = useTheme();
    const { logoUrl } = theme.custom;

    if (!logoUrl) {
        return null;
    }

    return (
        <StyledLoginLogoContainer>
            <StyledLoginLogoBlock>
                <StyledLoginLogoImage
                    src={logoUrl}
                    alt="Company Logo"
                />
            </StyledLoginLogoBlock>
        </StyledLoginLogoContainer>
    );
};
