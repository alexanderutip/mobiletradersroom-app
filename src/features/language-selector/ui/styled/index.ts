import { styled, Box, Select, MenuItem as MuiMenuItem } from '@mui/material';

export const StyledContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.one)
}));

export const StyledSelect = styled(Select)(({ theme }) => ({
    padding: theme.spacing(theme.custom.spacing.gap.two, theme.custom.spacing.list.paddingHorizontal),
    borderRadius: theme.shape.borderRadius,
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    WebkitTapHighlightColor: 'transparent',
    '& .MuiSelect-select': {
        color: theme.palette.text.primary,
        '&:focus': {
            outline: 'none',
            backgroundColor: 'transparent'
        }
    },
    '& .MuiSvgIcon-root': {
        color: theme.palette.text.secondary
    },
    '&:focus': {
        outline: 'none'
    },
    '&:focus-visible': {
        outline: 'none'
    },
    '&.Mui-focused': {
        outline: 'none',
        boxShadow: 'none'
    },
    '&.MuiOutlinedInput-root': {
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: 'transparent'
        }
    }
}));

export const StyledMenuItem = styled(MuiMenuItem)(({ theme }) => ({
    color: theme.palette.text.primary,
    '&.Mui-selected': {
        backgroundColor: theme.palette.selector.active.background,
        color: theme.palette.selector.active.color
    }
}));
