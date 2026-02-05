import { styled } from '@mui/material/styles';

export const StyledLogoContainer = styled('div')(() => ({
    display: 'inline-flex',
    alignItems: 'center',
    lineHeight: 0,
    flexShrink: 0
}));

export const StyledLogoImage = styled('img', {
    shouldForwardProp: (prop) => prop !== '$maxHeight'
})<{ $maxHeight?: number }>(({ $maxHeight }) => ({
    display: 'block',
    height: $maxHeight === undefined ? 'auto' : `${$maxHeight}px`,
    width: 'auto',
    maxHeight: $maxHeight === undefined ? 'none' : `${$maxHeight}px`
}));
