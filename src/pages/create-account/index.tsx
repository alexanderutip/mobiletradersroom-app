import { useNavigate } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { Button } from 'shared/ui/button';
import { Logo } from 'shared/ui/logo';

import {
    StyledPage,
    StyledContent,
    StyledHeader,
    StyledTitle,
    StyledInfo
} from './styled';

export const CreateAccountPage = () => {
    const navigate = useNavigate();

    const handleBack = () => {
        navigate('/accounts');
    };

    return (
        <StyledPage>
            <StyledContent>
                <StyledHeader>
                    <Logo
                        width={40}
                        height={40}
                        alt="Company Logo"
                    />
                    <StyledTitle variant="h4">
                        Открытие счета
                    </StyledTitle>
                </StyledHeader>
                <StyledInfo>
                    <p>Страница открытия счета находится в разработке</p>
                </StyledInfo>
                <Button
                    onClick={handleBack}
                    variant="outline"
                    fullWidth
                >
                    Назад к списку счетов
                </Button>
            </StyledContent>
            <BottomNavigation />
        </StyledPage>
    );
};
