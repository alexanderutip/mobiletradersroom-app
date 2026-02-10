import { styled, Box, IconButton } from '@mui/material';

const HEADER_ACTIONS_GAP = 1.5;
const HEADER_TO_CONTENT_GAP = 2;

export const StyledHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: theme.spacing(theme.custom.spacing.gap.two),
    marginBottom: theme.spacing(theme.custom.spacing.layout?.headerToContentGap ?? HEADER_TO_CONTENT_GAP),
    flex: 1
}));

export const StyledHeaderLeft = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(HEADER_ACTIONS_GAP),
    minWidth: 0
}));

export const StyledBackButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.primary,
    padding: theme.spacing(theme.custom.spacing.gap.one)
}));
