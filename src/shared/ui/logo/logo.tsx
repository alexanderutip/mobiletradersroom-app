import { useTheme } from 'shared/lib/theme/use-theme';

interface LogoProps {
    className?: string;
    width?: number;
    height?: number;
    alt?: string;
}

export const Logo = ({ className = '', width = 40, height = 40, alt = 'Logo' }: LogoProps) => {
    const theme = useTheme();
    const { logoUrl } = theme.custom;

    if (!logoUrl) {
        return null;
    }

    return (
        <img
            src={logoUrl}
            alt={alt}
            width={width}
            height={height}
            className={className}
        />
    );
};
