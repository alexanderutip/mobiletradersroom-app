import { styled, Box, Typography } from '@mui/material';

import { GAP_TINY_PX, OPACITY_HOVER } from 'shared/constants';

const EXPAND_TRANSITION_MS = 200;

export const StyledTitleContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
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
    gap: `${GAP_TINY_PX}px`,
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
