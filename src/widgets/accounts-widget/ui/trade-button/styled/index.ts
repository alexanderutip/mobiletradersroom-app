import { styled, Button } from '@mui/material';

export const StyledTradeButton = styled(Button)(({ theme }) => ({
    width: '100%',
    marginTop: '8px',
    padding: '12px',
    textTransform: 'none',
    fontSize: theme.typography.button.fontSize,
    fontWeight: theme.typography.button.fontWeight,
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.primary.contrastText
}));
