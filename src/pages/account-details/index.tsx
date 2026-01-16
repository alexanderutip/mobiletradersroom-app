import { useParams, useNavigate } from 'react-router-dom';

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

export const AccountDetailsPage = () => {
    const { accountId } = useParams<{ accountId: string }>();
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
                        Информация по счету
                    </StyledTitle>
                </StyledHeader>
                <StyledInfo>
                    <p>ID счета: {accountId}</p>
                    <p>Страница находится в разработке</p>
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
