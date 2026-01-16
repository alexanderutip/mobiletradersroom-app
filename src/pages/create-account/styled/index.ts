import { styled, Box, Typography, FormControl as MuiFormControl } from '@mui/material';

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
    marginBottom: '24px'
}));

export const StyledTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h4.fontSize,
    fontWeight: 700,
    color: theme.palette.text.primary
}));

export const StyledForm = styled(Box)(() => ({
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
}));

export const StyledFormControl = styled(MuiFormControl)(() => ({
    width: '100%'
}));

export const StyledDepositField = styled(Box)(() => ({
    width: '100%'
}));
