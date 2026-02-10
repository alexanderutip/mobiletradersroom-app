import { styled, Box } from '@mui/material';

import { DEFAULT_SPACING } from 'shared/constants';

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: theme.spacing(theme.custom.spacing.page?.bottomOffset ?? DEFAULT_SPACING.page.bottomOffset)
}));

export const StyledContent = styled(Box)(({ theme }) => ({
    padding: theme.spacing(theme.custom.spacing.screen.indent)
}));
