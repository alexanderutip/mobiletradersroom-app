import { styled, Box } from '@mui/material';

const SPACING_TWO = 2;

export const StyledWidget = styled(Box)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(SPACING_TWO),
    width: '100%'
}));
