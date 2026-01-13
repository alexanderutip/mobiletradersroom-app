import { styled, Box, Container, Button as MuiButton } from '@mui/material';

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.default,
    padding: '0px 8px'
}));

export const StyledContainer = styled(Container)(() => ({
    width: '100%',
    maxWidth: '448px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
}));

export const StyledHeader = styled(Box)({
    display: 'flex',
    justifyContent: 'flex-end'
});

export const StyledLinkContainer = styled(Box)({
    textAlign: 'center'
});

export const StyledLink = styled(MuiButton)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    color: theme.palette.primary.main,
    textDecoration: 'underline',
    textTransform: 'none',
    padding: 0,
    minWidth: 'auto',
    '&:hover': {
        color: theme.palette.primary.dark,
        backgroundColor: 'transparent',
        textDecoration: 'underline'
    }
}));
