import { styled, Box, Typography, IconButton } from '@mui/material';

export const StyledHeader = styled(Box)({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%'
});

export const StyledTitle = styled(Typography)(({ theme }) => ({
    fontSize: theme.typography.h6.fontSize,
    fontWeight: theme.typography.h6.fontWeight,
    color: theme.palette.text.headlinePrimary,
    cursor: 'pointer',
    '&:hover': {
        opacity: 0.8
    }
}));

export const StyledAddButton = styled(IconButton)(({ theme }) => {
    const { cta } = theme.palette.buttons;

    return {
        width: '32px',
        height: '32px',
        borderRadius: '50%',
        backgroundColor: cta.backgroundActive,
        color: cta.text,
        '&:hover': {
            backgroundColor: cta.backgroundActive
        },
        '&:disabled': {
            backgroundColor: cta.backgroundDisabled,
            color: cta.text
        }
    };
});
