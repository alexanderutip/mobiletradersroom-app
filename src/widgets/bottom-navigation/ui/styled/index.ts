import { styled, Box, Button, Typography } from '@mui/material';

import { Z_INDEX_BOTTOM_NAVIGATION } from '../../constants';

const ICON_SIZE = 32;

export const StyledNav = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.palette.background.menu,
    borderTop: `1px solid ${theme.palette.divider}`,
    zIndex: Z_INDEX_BOTTOM_NAVIGATION,
    padding: '8px'
}));

export const StyledNavContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: theme.spacing(0, theme.custom.spacing.gap.two)
}));

export const StyledNavButton = styled(Button, {
    shouldForwardProp: (prop) => prop !== 'active'
})<{ active?: boolean }>(() => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    height: '100%',
    minWidth: 0,
    textTransform: 'none',
    padding: 0,
    '&:hover': {
        backgroundColor: 'transparent'
    }
}));

export const StyledIconContainer = styled(Box)(({ theme }) => ({
    width: `${ICON_SIZE}px`,
    height: `${ICON_SIZE}px`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(theme.custom.spacing.gap.two),
    '& svg': {
        color: 'unset',
        fill: 'unset'
    }
}));

export const StyledLabel = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'active'
})<{ active?: boolean }>(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    fontWeight: theme.typography.body2.fontWeight,
    color: theme.palette.menu.labels
}));
