import { styled, Box, IconButton } from '@mui/material';

export const StyledHeader = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    marginBottom: '8px',
    flex: 1
}));

export const StyledHeaderLeft = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    minWidth: 0
}));

export const StyledHeaderRight = styled(Box)(() => ({
    marginLeft: 'auto',
    display: 'flex',
    alignItems: 'center',
    flexShrink: 0
}));

export const StyledBackButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.text.primary,
    padding: theme.spacing(1)
}));
