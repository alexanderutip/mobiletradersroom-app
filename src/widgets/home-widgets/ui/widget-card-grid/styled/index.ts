import { styled, Box, Grid, Typography } from '@mui/material';

import { SPACING_THREE } from 'shared/constants';

export const StyledGrid = styled(Grid)(({ theme }) => ({
    marginTop: 0
}));

export const StyledGridItem = styled(Box)(({ theme }) => ({
    backgroundColor: 'transparent',
    borderRadius: theme.shape.borderRadius,
    border: 'none',
    padding: theme.spacing(SPACING_THREE),
    textAlign: 'center'
}));

export const StyledItemText = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.caption.fontSize,
    color: theme.palette.text.secondary
}));
