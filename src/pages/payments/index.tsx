import { BottomNavigation } from 'widgets/bottom-navigation';

export const PaymentsPage = () => (
    <div className="min-h-screen bg-gray-50 pb-16">
        <div className="p-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">
                Платежи
            </h1>
        </div>
        <BottomNavigation />
    </div>
);
