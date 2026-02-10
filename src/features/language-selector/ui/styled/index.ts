import { styled, Box, Select, MenuItem as MuiMenuItem } from '@mui/material';

import { DEFAULT_SPACING } from 'shared/constants';

export const StyledContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.one)
}));

export const StyledSelect = styled(Select)(({ theme }) => ({
    padding: theme.spacing(theme.custom.spacing.gap.two, theme.custom.spacing.list?.paddingHorizontal
        ?? DEFAULT_SPACING.list.paddingHorizontal),
    borderRadius: theme.shape.borderRadius,
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    '& .MuiSelect-select': {
        color: theme.palette.text.primary
    },
    '& .MuiSvgIcon-root': {
        color: theme.palette.text.secondary
    },
    '&:focus': {
        outline: 'none'
    }
}));

export const StyledMenuItem = styled(MuiMenuItem)(({ theme }) => ({
    color: theme.palette.text.primary,
    '&.Mui-selected': {
        backgroundColor: theme.palette.selector.active.background,
        color: theme.palette.selector.active.color
    }
}));
