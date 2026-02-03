import { styled, Box } from '@mui/material';

import { SCREEN_INDENT } from 'shared/constants';

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: '64px'
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(SCREEN_INDENT)
}));
