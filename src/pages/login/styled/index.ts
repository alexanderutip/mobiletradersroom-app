import { styled, Box, Container, Button as MuiButton } from '@mui/material';

import { AUTH_FORM_MAX_WIDTH_PX, DEFAULT_SPACING } from 'shared/constants';

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.palette.background.default,
    padding: `0 ${theme.spacing(theme.custom.spacing.screen.indent)} ${theme.spacing(theme.custom.spacing.page?.bottomOffset ?? DEFAULT_SPACING.page.bottomOffset)}`,
    boxSizing: 'border-box'
}));

export const StyledContainer = styled(Container)(({ theme }) => ({
    width: '100%',
    maxWidth: `${AUTH_FORM_MAX_WIDTH_PX}px`,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.container?.gap ?? DEFAULT_SPACING.container.gap)
}));

export const StyledFooter = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing(theme.custom.spacing.footer?.paddingY ?? DEFAULT_SPACING.footer.paddingY, 0)
}));

export const StyledLinkContainer = styled(Box)(({ theme }) => ({
    textAlign: 'center',
    marginBottom: theme.spacing(theme.custom.spacing.link?.marginBottom ?? DEFAULT_SPACING.link.marginBottom)
}));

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
