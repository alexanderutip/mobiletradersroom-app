import { styled, Box, Container } from '@mui/material';

import { AUTH_FORM_MAX_WIDTH_PX, SCREEN_INDENT } from 'shared/constants';

import { AUTH_HEADER_HEIGHT_PX } from '../../auth-page-header/styled';

export const StyledAuthLayout = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default
}));

export const StyledAuthContent = styled(Box)(({ theme }) => {
    const headerGap = theme.spacing(theme.custom.spacing.layout.headerToContentGap);

    return {
        flex: 1,
        paddingTop: `calc(${AUTH_HEADER_HEIGHT_PX}px + ${headerGap})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: `calc(${AUTH_HEADER_HEIGHT_PX}px + ${theme.spacing(SCREEN_INDENT)}) ${theme.spacing(SCREEN_INDENT)} ${theme.spacing(SCREEN_INDENT)}`,
        boxSizing: 'border-box'
    };
});

export const StyledAuthContainer = styled(Container)(({ theme }) => ({
    width: '100%',
    maxWidth: `${AUTH_FORM_MAX_WIDTH_PX}px`,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(theme.custom.spacing.container.gap),
    paddingLeft: 0,
    paddingRight: 0
}));
