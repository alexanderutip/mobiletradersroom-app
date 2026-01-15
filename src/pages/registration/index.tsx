import { RegistrationForm } from 'features/auth';
import { LanguageSelector } from 'features/language-selector';

import {
    StyledPage,
    StyledContainer,
    StyledHeader
} from './styled';

export const RegistrationPage = () => (
    <StyledPage>
        <StyledContainer>
            <StyledHeader>
                <LanguageSelector />
            </StyledHeader>
            <RegistrationForm />
        </StyledContainer>
    </StyledPage>
);
