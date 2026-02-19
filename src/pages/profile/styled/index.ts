import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const AVATAR_SIZE = 64;

export const StyledInfoBlock = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.two),
    padding: theme.spacing(theme.custom.spacing.content.padding),
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`
}));

export const StyledAvatar = styled('img')(() => ({
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: '50%',
    objectFit: 'cover',
    flexShrink: 0
}));

export const StyledAvatarPlaceholder = styled(Box)(({ theme }) => {
    const { cta } = theme.palette.buttons;

    return {
        width: AVATAR_SIZE,
        height: AVATAR_SIZE,
        borderRadius: '50%',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: cta.background,
        color: cta.text
    };
});

export const StyledActions = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.form.gap),
    marginTop: theme.spacing(theme.custom.spacing.gapLarge)
}));
