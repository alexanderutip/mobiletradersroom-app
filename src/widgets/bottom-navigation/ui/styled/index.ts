import { styled, Box, Button, Typography } from '@mui/material';

import { Z_INDEX_BOTTOM_NAVIGATION } from '../../constants';

export const StyledNav = styled(Box)(({ theme }) => ({
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.palette.background.paper,
    borderTop: `1px solid ${theme.palette.divider}`,
    zIndex: Z_INDEX_BOTTOM_NAVIGATION
}));

export const StyledNavContainer = styled(Box)(() => ({
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    height: '64px',
    padding: '0px 2px'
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
    width: '32px',
    height: '32px',
    borderRadius: theme.shape.borderRadius,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '2px',
    backgroundColor: active ? theme.palette.warning.main : theme.palette.background.paper,
    border: active ? 'none' : `1px solid ${theme.palette.divider}`,
    color: active ? theme.palette.common.white : theme.palette.text.disabled
}));

export const StyledLabel = styled(Typography, {
    shouldForwardProp: (prop) => prop !== 'active'
})<{ active?: boolean }>(({ theme, active }) => ({
    fontSize: theme.typography.caption.fontSize,
    color: active ? theme.palette.text.primary : theme.palette.text.secondary
}));
