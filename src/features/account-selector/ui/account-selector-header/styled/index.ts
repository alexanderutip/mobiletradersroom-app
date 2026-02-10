import { styled, Box, Typography } from '@mui/material';

import { OPACITY_HOVER } from 'shared/constants';

const EXPAND_TRANSITION_MS = 200;

export const StyledTitleContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.one),
    cursor: 'pointer',
    userSelect: 'none',
    flex: 1,
    '&:hover': {
        opacity: OPACITY_HOVER
    }
}));

export const StyledTitle = styled(Typography)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(theme.custom.spacing.gap.one),
    color: theme.palette.text.headlinePrimary
}));

interface StyledExpandIconProps {
    isOpen: boolean;
}

export const StyledExpandIcon = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isOpen'
})<StyledExpandIconProps>(({ theme, isOpen }) => ({
    display: 'flex',
    alignItems: 'center',
    color: theme.palette.text.secondary,
    transition: `transform ${EXPAND_TRANSITION_MS}ms ease`,
    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
}));
