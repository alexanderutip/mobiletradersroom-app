import { router } from 'app/router';

import { configService } from 'shared/lib/config';
import { localStorage } from 'shared/lib/storage';

import type { NavigateOptions, To } from 'react-router-dom';

class NavigationService {
    navigate(to: To | string | undefined, options?: NavigateOptions): void {
        if (typeof window === 'undefined') {
            return;
        }

        if (to === undefined) {
            return;
        }

        if (typeof to === 'string' && (to.startsWith('http://') || to.startsWith('https://'))) {
            window.location.href = to;

            return;
        }

        const path: To = to;

        router.navigate(path, options);
    }

    navigateToLogin(): void {
        if (typeof window === 'undefined') {
            return;
        }

        const currentPath = window.location.pathname;

        if (currentPath !== '/login') {
            this.navigate('/login', { replace: true });
        }
    }

    getMobileWebTerminalUrl(): string | undefined {
        const baseUrl = configService.getMobileWebTerminal();

        if (!baseUrl) {
            return undefined;
        }

        const apstoken = localStorage.get('acsToken');
        const apsuserid = localStorage.get('acsUserId');
        const lang = localStorage.get('lang') ?? 'ru';

        const url = new URL(baseUrl);

        url.searchParams.set('apstoken', apstoken ?? '');
        url.searchParams.set('apsuserid', apsuserid ?? '');
        url.searchParams.set('lang', lang);

        return url.toString();
    }
}

export const navigationService = new NavigationService();
