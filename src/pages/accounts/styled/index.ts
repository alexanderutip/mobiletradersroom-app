import { styled, Box, Typography } from '@mui/material';

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: '64px'
}));

export const StyledContent = styled(Box)(() => ({
    padding: '8px'
}));

export const StyledHeader = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '8px'
}));

export const StyledTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h4.fontSize,
    fontWeight: 700,
    color: theme.palette.text.primary
}));

const SPACING_ONE = 1;
const SPACING_TWO = 2;

export const StyledAccountsList = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_ONE),
    marginBottom: theme.spacing(SPACING_TWO)
}));

export const StyledCreateButton = styled(Box)(({ theme }) => ({
    marginTop: theme.spacing(SPACING_TWO)
}));
