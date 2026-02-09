import { styled, Box, Select, MenuItem as MuiMenuItem } from '@mui/material';

export const StyledContainer = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
}));

export const StyledSelect = styled(Select)(({ theme }) => ({
    padding: '2px 4px',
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
