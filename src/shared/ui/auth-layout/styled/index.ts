import { styled, Box, Container } from '@mui/material';

import { AUTH_FORM_MAX_WIDTH_PX } from 'shared/constants';

import { AUTH_HEADER_HEIGHT_PX } from '../../auth-page-header/styled';

export const StyledAuthLayout = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default
}));

export const StyledAuthContent = styled(Box, {
    shouldForwardProp: (prop) => prop !== '$hasHeader'
})<{ $hasHeader?: boolean }>(({ theme, $hasHeader = true }) => {
    const indent = theme.spacing(theme.custom.spacing.screen.indent);
    const topPadding = $hasHeader
        ? `calc(${AUTH_HEADER_HEIGHT_PX}px + ${indent})`
        : indent;

    return {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: `${topPadding} ${indent} ${indent}`,
        boxSizing: 'border-box'
    };
});

export const StyledAuthContainer = styled(Container)(({ theme }) => ({
    width: '100%',
    maxWidth: `${AUTH_FORM_MAX_WIDTH_PX}px`,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.gapLarge),
    paddingLeft: 0,
    paddingRight: 0
}));
