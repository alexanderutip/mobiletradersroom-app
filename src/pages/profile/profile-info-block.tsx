import { Box, Typography } from '@mui/material';

import { useTranslation } from 'shared/lib/i18n';

import type { AccountInfo } from 'entities/profile';

import { StyledAvatar, StyledAvatarPlaceholder, StyledInfoBlock } from './styled';

function getInitials(firstName?: string, secondName?: string): string {
    const first = (firstName || '').trim().charAt(0).toUpperCase();
    const second = (secondName || '').trim().charAt(0).toUpperCase();

    if (first || second) {
        return first + second;
    }

    return '?';
}

interface ProfileInfoBlockProps {
    accountInfo: AccountInfo | undefined;
    isLoading: boolean;
}

export const ProfileInfoBlock = ({ accountInfo, isLoading }: ProfileInfoBlockProps) => {
    const { t } = useTranslation();

    if (isLoading || !accountInfo) {
        return (
            <StyledInfoBlock>
                <StyledAvatarPlaceholder>
                    <Typography
                        variant="body1"
                        color="inherit"
                    >
                        …
                    </Typography>
                </StyledAvatarPlaceholder>
                <Box sx={{ flex: 1 }}>
                    <Typography
                        variant="body1"
                        color="text.secondary"
                    >
                        {t('common.loading')}
                    </Typography>
                </Box>
            </StyledInfoBlock>
        );
    }

    const fullName = [accountInfo.first_name, accountInfo.second_name].filter(Boolean).join(' ') || '—';
    const initials = getInitials(accountInfo.first_name, accountInfo.second_name);

    return (
        <StyledInfoBlock>
            {accountInfo.avatar ? (
                <StyledAvatar
                    alt=""
                    src={accountInfo.avatar}
                />
            ) : (
                <StyledAvatarPlaceholder>
                    <Typography
                        variant="body1"
                        fontWeight={600}
                        color="inherit"
                    >
                        {initials}
                    </Typography>
                </StyledAvatarPlaceholder>
            )}
            <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                    variant="body1"
                    fontWeight={600}
                    noWrap
                >
                    {fullName}
                </Typography>
                <Typography
                    variant="body2"
                    color="text.secondary"
                    noWrap
                >
                    {accountInfo.email || '—'}
                </Typography>
            </Box>
        </StyledInfoBlock>
    );
};
