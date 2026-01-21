import { styled, Box, IconButton } from '@mui/material';

const SPACING_ONE = 1;
const SPACING_TWO = 2;

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: '64px'
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(SPACING_ONE)
}));

export const StyledHeader = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '8px',
    flex: 1
}));

export const StyledBackButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.primary,
    padding: theme.spacing(1)
}));

export const StyledTradingHistoryButton = styled(Box)(({ theme }) => ({
    marginTop: theme.spacing(SPACING_TWO),
    width: '100%'
}));
