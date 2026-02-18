import { styled, Box } from '@mui/material';

export const StyledActionsContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.container.gap),
    width: '100%'
}));

export const StyledActionButton = styled(Box)(() => ({
    width: '100%'
}));
