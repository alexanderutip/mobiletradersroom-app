import { styled, Box, Typography } from '@mui/material';

const SPACING_ONE = 1;
const SPACING_TWO = 2;

export const StyledPage = styled(Box)(({ theme }) => ({
    minHeight: '100vh',
    backgroundColor: theme.palette.background.default,
    paddingBottom: '64px'
}));

export const StyledContent = styled(Box)(() => ({
    padding: '8px'
}));

export const StyledHeader = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    marginBottom: '8px'
}));

export const StyledTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h4.fontSize,
    fontWeight: 700,
    color: theme.palette.text.primary
}));

export const StyledInfo = styled(Box)(({ theme }) => ({
    padding: theme.spacing(SPACING_TWO),
    marginBottom: theme.spacing(SPACING_TWO),
    backgroundColor: theme.palette.background.paper,
    borderRadius: theme.shape.borderRadius,
    '& p': {
        margin: 0,
        marginBottom: theme.spacing(SPACING_ONE),
        fontSize: theme.typography.body1.fontSize,
        color: theme.palette.text.primary,
        '&:last-child': {
            marginBottom: 0
        }
    }
}));
