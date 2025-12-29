import { BottomNavigation } from 'widgets/bottom-navigation';
import { Logo } from 'shared/ui/logo';
import { WidgetsList } from 'widgets/home-widgets';

export const HomePage = () => (
    <div className="min-h-screen bg-gray-50 pb-16">
        <div className="p-4">
            <div className="flex items-center gap-3 mb-4">
                <Logo className="flex-shrink-0" width={40} height={40} alt="Company Logo" />
                <h1 className="text-2xl font-bold text-gray-900">
                    Главная
                </h1>
            </div>
            <WidgetsList />
        </div>
        <BottomNavigation />
    </div>
);
