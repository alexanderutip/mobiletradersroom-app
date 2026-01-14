import { EmailVerificationForm } from 'features/auth';

import {
    StyledPage,
    StyledContainer
} from './styled';

export const EmailVerificationPage = () => (
    <StyledPage>
        <StyledContainer>
            <EmailVerificationForm />
        </StyledContainer>
    </StyledPage>
);
