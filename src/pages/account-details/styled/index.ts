import { styled, Box } from '@mui/material';

const SPACING_TWO = 2;

export const StyledTradingHistoryButton = styled(Box)(({ theme }) => ({
    marginTop: theme.spacing(SPACING_TWO),
    width: '100%'
}));
