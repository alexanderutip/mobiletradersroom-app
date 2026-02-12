import { styled, Box, Container } from '@mui/material';

import { SCREEN_INDENT } from 'shared/constants';

import { AUTH_HEADER_HEIGHT_PX } from '../../auth-page-header/styled';

export const StyledAuthLayout = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.palette.background.default
}));

export const StyledAuthContent = styled(Box)(({ theme }) => ({
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: `calc(${AUTH_HEADER_HEIGHT_PX}px + ${theme.spacing(SCREEN_INDENT)}) ${theme.spacing(SCREEN_INDENT)} ${theme.spacing(SCREEN_INDENT)}`,
    boxSizing: 'border-box'
}));

export const StyledAuthContainer = styled(Container)(() => ({
    width: '100%',
    maxWidth: '448px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px'
}));
