import { useTheme } from 'shared/lib/theme/use-theme';

import { StyledLogoContainer, StyledLogoImage } from './styled';

interface LogoProps {
    className?: string;
    maxHeight?: number;
    alt?: string;
}

export const Logo = ({ className = '', maxHeight, alt = 'Logo' }: LogoProps) => {
    const theme = useTheme();
    const { logoUrl, logoMaxHeight } = theme.custom;

    if (!logoUrl) {
        return null;
    }

    const effectiveMaxHeight = maxHeight ?? logoMaxHeight;

    return (
        <StyledLogoContainer className={className}>
            <StyledLogoImage
                src={logoUrl}
                alt={alt}
                $maxHeight={effectiveMaxHeight}
            />
        </StyledLogoContainer>
    );
};
