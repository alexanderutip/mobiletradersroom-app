import { styled, Box } from '@mui/material';

import { SPACING_TWO } from 'shared/constants';

export const StyledCreateButton = styled(Box)(({ theme }) => ({
    marginTop: theme.spacing(SPACING_TWO)
}));
