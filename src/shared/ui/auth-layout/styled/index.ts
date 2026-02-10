import { styled, Box, Container } from '@mui/material';

import { AUTH_FORM_MAX_WIDTH_PX } from 'shared/constants';

import { AUTH_HEADER_HEIGHT_PX } from '../../auth-page-header/styled';

const CONTAINER_GAP = 12;
const HEADER_TO_CONTENT_GAP = 2;

export const StyledAuthLayout = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default
}));

export const StyledAuthContent = styled(Box)(({ theme }) => {
    const headerGap = theme.spacing(theme.custom.spacing.layout?.headerToContentGap ?? HEADER_TO_CONTENT_GAP);

    return {
        flex: 1,
        paddingTop: `calc(${AUTH_HEADER_HEIGHT_PX}px + ${headerGap})`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: theme.spacing(theme.custom.spacing.screen.indent),
        boxSizing: 'border-box'
    };
});

export const StyledAuthContainer = styled(Container)(() => ({
    width: '100%',
    maxWidth: `${AUTH_FORM_MAX_WIDTH_PX}px`,
    display: 'flex',
    flexDirection: 'column',
    gap: `${CONTAINER_GAP}px`
}));
