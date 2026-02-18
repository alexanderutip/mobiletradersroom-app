import { styled, Box } from '@mui/material';

export const StyledContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.container.gap)
}));
