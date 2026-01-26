import { styled, Box } from '@mui/material';

const SPACING_ONE = 1;

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: '64px'
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(SPACING_ONE)
}));
