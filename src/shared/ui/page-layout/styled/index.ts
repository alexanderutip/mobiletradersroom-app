import { styled, Box } from '@mui/material';

const PAGE_BOTTOM = 16;

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: theme.spacing(PAGE_BOTTOM)
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(theme.custom.spacing.screen.indent)
}));
