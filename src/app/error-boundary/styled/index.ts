import { styled, Box, Typography } from '@mui/material';

const PADDING_X = 2;

export const StyledContainer = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.default,
    padding: theme.spacing(0, PADDING_X)
}));

export const StyledContent = styled(Box)({
    textAlign: 'center'
});

export const StyledTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h4.fontSize,
    fontWeight: theme.typography.h4.fontWeight,
    color: theme.palette.text.headlinePrimary,
    marginBottom: theme.spacing(theme.custom.spacing.gap.two)
}));

export const StyledMessage = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.body1.fontSize,
    fontWeight: theme.typography.body1.fontWeight,
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(theme.custom.spacing.gap.two)
}));
