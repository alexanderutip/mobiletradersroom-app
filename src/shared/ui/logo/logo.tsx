import { useEffect, useState } from 'react';
import { themeService } from 'shared/lib/theme';

interface LogoProps {
    className?: string;
    width?: number;
    height?: number;
    alt?: string;
}

export const Logo = ({ className = '', width = 40, height = 40, alt = 'Logo' }: LogoProps) => {
    const [logoUrl, setLogoUrl] = useState<string | null>(null);

    useEffect(() => {
        const loadLogo = async () => {
            await themeService.loadTheme();
            const url = themeService.getLogoUrl();
            setLogoUrl(url);
        };

        loadLogo();
    }, []);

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

