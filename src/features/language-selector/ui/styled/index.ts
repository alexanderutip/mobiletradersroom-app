import { styled, Box, Select } from '@mui/material';

export const StyledContainer = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
}));

export const StyledSelect = styled(Select)(({ theme }) => ({
    padding: '2px 4px',
    borderRadius: theme.shape.borderRadius,
    '&:focus': {
        outline: 'none'
    }
}));
