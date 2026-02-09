import { styled, Box } from '@mui/material';

import { SPACING_TWO } from 'shared/constants';

export const StyledActionsSection = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing(SPACING_TWO),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    border: `1px solid ${theme.palette.divider}`
}));
