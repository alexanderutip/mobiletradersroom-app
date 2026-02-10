import { styled, Box } from '@mui/material';

export const AUTH_HEADER_HEIGHT_PX = 56;

const HEADER_GAP = 16;

export const StyledAuthHeader = styled(Box)(({ theme }) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: `${AUTH_HEADER_HEIGHT_PX}px`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: `${HEADER_GAP}px`,
    padding: `0 ${theme.spacing(theme.custom.spacing.screen.indent)}`,
    backgroundColor: theme.palette.background.header,
    borderBottom: `1px solid ${theme.palette.divider}`,
    boxSizing: 'border-box',
    zIndex: theme.zIndex.appBar
}));
