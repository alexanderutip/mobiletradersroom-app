import { styled, Button } from '@mui/material';

export const StyledTradeButton = styled(Button)(({ theme }) => ({
    width: '100%',
    marginTop: '8px',
    padding: '12px',
    textTransform: 'none',
    fontWeight: 600,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.primary.contrastText
}));
