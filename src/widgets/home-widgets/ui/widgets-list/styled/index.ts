import { styled, Box } from '@mui/material';

import { SPACING_TWO } from 'shared/constants';

export const StyledContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_TWO)
}));
