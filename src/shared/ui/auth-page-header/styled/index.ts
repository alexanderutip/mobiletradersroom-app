import { styled, Box } from '@mui/material';

export const AUTH_HEADER_HEIGHT_PX = 56;

interface StyledAuthHeaderProps {
    alignLeft?: boolean;
}

export const StyledAuthHeader = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'alignLeft'
})<StyledAuthHeaderProps>(({ theme, alignLeft }) => ({
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: `${AUTH_HEADER_HEIGHT_PX}px`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: alignLeft ? 'flex-start' : 'space-between',
    gap: theme.spacing(theme.custom.spacing.gap.four),
    padding: `0 ${theme.spacing(theme.custom.spacing.screen.indent)}`,
    backgroundColor: theme.palette.background.header,
    borderBottom: `1px solid ${theme.palette.divider}`,
    boxSizing: 'border-box',
    zIndex: theme.zIndex.appBar
}));
