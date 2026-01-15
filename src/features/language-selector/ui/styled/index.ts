import { styled, Box, Select, InputLabel } from '@mui/material';

export const StyledContainer = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
}));

export const StyledLabel = styled(InputLabel)(({ theme }) => ({
    fontSize: theme.typography.body2.fontSize,
    color: theme.palette.text.secondary
}));

export const StyledSelect = styled(Select)(({ theme }) => ({
    padding: '2px 4px',
    borderRadius: theme.shape.borderRadius,
    '&:focus': {
        outline: 'none'
    }
}));
