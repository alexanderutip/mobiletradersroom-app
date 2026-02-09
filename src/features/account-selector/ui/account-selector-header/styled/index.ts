import { styled, Box, Typography } from '@mui/material';

export const StyledTitleContainer = styled(Box)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(1),
    cursor: 'pointer',
    userSelect: 'none',
    flex: 1,
    '&:hover': {
        opacity: 0.8
    }
}));

export const StyledTitle = styled(Typography)(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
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
    transition: 'transform 0.2s ease',
    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
}));
