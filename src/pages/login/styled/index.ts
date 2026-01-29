import { styled, Box, Container, Button as MuiButton } from '@mui/material';

const FOOTER_HEIGHT = 56;

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.default,
    padding: '0px 8px',
    paddingBottom: `${FOOTER_HEIGHT}px`
}));

export const StyledContainer = styled(Container)(() => ({
    width: '100%',
    maxWidth: '448px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
}));

export const StyledFooter = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '16px 0',
    backgroundColor: theme.palette.background.paper,
    borderTop: `1px solid ${theme.palette.divider}`
}));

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
