import { router } from 'app/router';

import type { NavigateOptions, To } from 'react-router-dom';

class NavigationService {
    navigate(to: To, options?: NavigateOptions): void {
        if (typeof window === 'undefined') {
            return;
        }

        router.navigate(to, options);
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
}

export const navigationService = new NavigationService();
