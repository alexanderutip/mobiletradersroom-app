import { styled, Box } from '@mui/material';

import { SPACING_THREE, SPACING_FOUR } from 'shared/constants';

export const StyledCard = styled(Box)(({ theme }) => ({
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`,
    padding: theme.spacing(SPACING_FOUR),
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_THREE)
}));
