import { styled, Box, Select, MenuItem as MuiMenuItem } from '@mui/material';

import { GAP_TINY_PX } from 'shared/constants';

const PADDING_Y = 2;
const PADDING_X = 4;

export const StyledContainer = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: `${GAP_TINY_PX}px`
}));

export const StyledSelect = styled(Select)(({ theme }) => ({
    padding: `${PADDING_Y}px ${PADDING_X}px`,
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
