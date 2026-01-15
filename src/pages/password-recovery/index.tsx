import { PasswordRecoveryForm } from 'features/auth';
import { LanguageSelector } from 'features/language-selector';

import {
    StyledPage,
    StyledContainer,
    StyledHeader
} from './styled';

export const PasswordRecoveryPage = () => (
    <StyledPage>
        <StyledContainer>
            <StyledHeader>
                <LanguageSelector />
            </StyledHeader>
            <PasswordRecoveryForm />
        </StyledContainer>
    </StyledPage>
);
