import { styled, Box, Container, Button as MuiButton } from '@mui/material';

import { SCREEN_INDENT } from 'shared/constants';

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.default,
    padding: `0 ${theme.spacing(SCREEN_INDENT)} 56px`,
    boxSizing: 'border-box'
}));

export const StyledContainer = styled(Container)(() => ({
    width: '100%',
    maxWidth: '448px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
}));

export const StyledFooter = styled(Box)({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '16px 0'
});

export const StyledLinkContainer = styled(Box)({
    textAlign: 'center',
    marginBottom: '1em'
});

export const StyledLink = styled(MuiButton)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.text.headlinePrimary,
    textDecoration: 'underline',
    textTransform: 'none',
    padding: 0,
    minWidth: 'auto',
    '&:hover': {
        color: theme.palette.text.secondary,
        backgroundColor: 'transparent',
        textDecoration: 'underline'
    }
}));
