import { styled, Box, IconButton } from '@mui/material';

import { DEFAULT_SPACING } from 'shared/constants';

export const StyledHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(theme.custom.spacing.gap.two),
    marginBottom: theme.spacing(theme.custom.spacing.layout?.headerToContentGap
        ?? DEFAULT_SPACING.layout.headerToContentGap),
    flex: 1
}));

export const StyledHeaderLeft = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.list?.paddingVertical ?? DEFAULT_SPACING.list.paddingVertical),
    minWidth: 0
}));

export const StyledBackButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.primary,
    padding: theme.spacing(theme.custom.spacing.gap.one)
}));
