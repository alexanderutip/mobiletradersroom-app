import { styled, Box } from '@mui/material';

export const StyledWidget = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.container.gap),
    width: '100%'
}));
