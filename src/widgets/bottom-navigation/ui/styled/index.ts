import { styled, Box, Button, Typography } from '@mui/material';

import { Z_INDEX_BOTTOM_NAVIGATION } from '../../constants';

const HEIGHT = 64;
const ICON_SIZE = 32;
const ACTIVE_BORDER_WIDTH = 2;

export const StyledNav = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.palette.background.menu,
    borderTop: `1px solid ${theme.palette.divider}`,
    zIndex: Z_INDEX_BOTTOM_NAVIGATION
}));

export const StyledNavContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: `${HEIGHT}px`,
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

export const StyledIconContainer = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'active'
})<{ active?: boolean }>(({ theme, active }) => ({
    width: `${ICON_SIZE}px`,
    height: `${ICON_SIZE}px`,
    borderRadius: theme.shape.borderRadius,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing(theme.custom.spacing.gap.two),
    backgroundColor: 'transparent',
    border: active
        ? `${ACTIVE_BORDER_WIDTH}px solid ${theme.palette.menu.icons}`
        : `1px solid ${theme.palette.divider}`,
    color: theme.palette.menu.icons
}));

export const StyledLabel = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'active'
})<{ active?: boolean }>(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    fontWeight: theme.typography.caption.fontWeight,
    color: theme.palette.menu.labels
}));
