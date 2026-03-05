import { styled, Box, IconButton } from '@mui/material';

export const StyledHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    gap: theme.spacing(theme.custom.spacing.gap.two),
    marginBottom: theme.spacing(theme.custom.spacing.layout.headerToContentGap)
}));

export const StyledHeaderLeft = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.list.paddingVertical),
    minWidth: 0,
    flexShrink: 0
}));

export const StyledHeaderCenter = styled(Box)<{ $alignRight?: boolean }>(({ $alignRight }) => ({
    display: 'flex',
    alignItems: 'center',
    flex: 1,
    minWidth: 0,
    justifyContent: $alignRight ? 'end' : 'flex-start'
}));

export const StyledHeaderRight = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0
}));

export const StyledBackButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.primary,
    padding: theme.spacing(theme.custom.spacing.gap.one)
}));
