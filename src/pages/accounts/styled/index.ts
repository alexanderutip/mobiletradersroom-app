import { styled, Box } from '@mui/material';

const SPACING_TWO = 2;

export const StyledCreateButton = styled(Box)(({ theme }) => ({
    marginTop: theme.spacing(SPACING_TWO)
}));
