import { styled, Box } from '@mui/material';

import { SPACING_HALF, SPACING_ONE, SPACING_TWO } from 'shared/constants';

export const StyledCard = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(SPACING_TWO),
    marginBottom: theme.spacing(SPACING_TWO),
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_ONE + SPACING_HALF)
}));
