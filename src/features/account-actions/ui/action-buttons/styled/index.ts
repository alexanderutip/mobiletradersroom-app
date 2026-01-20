import { styled, Box } from '@mui/material';

const SPACING_ONE = 1;

export const StyledActionsContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_ONE),
    width: '100%'
}));

export const StyledActionButton = styled(Box)(() => ({
    width: '100%'
}));
