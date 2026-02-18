import { styled, Box, Typography, IconButton } from '@mui/material';

import { OPACITY_HOVER } from 'shared/constants';

const ADD_BUTTON_SIZE = 32;

export const StyledHeader = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.four),
    width: '100%'
}));

export const StyledTitle = styled(Typography)(({ theme }) => ({
    flex: 1,
    minWidth: 0,
    fontSize: theme.typography.h6.fontSize,
    fontWeight: theme.typography.h6.fontWeight,
    color: theme.palette.text.headlineSecondary,
    cursor: 'pointer',
    '&:hover': {
        opacity: OPACITY_HOVER
    }
}));

export const StyledAddButton = styled(IconButton)(({ theme }) => {
    const { cta } = theme.palette.buttons;

    return {
        width: `${ADD_BUTTON_SIZE}px`,
        height: `${ADD_BUTTON_SIZE}px`,
        borderRadius: '50%',
        backgroundColor: cta.background,
        color: cta.text,
        '&:active': {
            backgroundColor: cta.backgroundActive
        },
        '&:disabled': {
            backgroundColor: cta.backgroundDisabled,
            color: cta.textDisabled
        }
    };
});
