import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { useChangePasswordMutation } from 'entities/profile';

import { ControlledInput } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { useNotification } from 'shared/lib/notifications';
import { Button } from 'shared/ui';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

import { changePasswordSchema, type ChangePasswordFormValues } from './lib/change-password-schema';

import { StyledPersonalDataForm } from './styled';

const MAX_PASSWORD_LENGTH = 15;

export const ProfileChangePasswordPage = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { showSuccess, showError } = useNotification();
    const changePasswordMutation = useChangePasswordMutation();

    const { control, handleSubmit, formState } = useForm<ChangePasswordFormValues>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            repeatPassword: ''
        },
        mode: 'all'
    });

    const isFormValid = formState.isValid;
    const { isPending } = changePasswordMutation;

    const onSubmit = async (data: ChangePasswordFormValues) => {
        try {
            await changePasswordMutation.mutateAsync({
                current_password: data.currentPassword,
                new_password: data.newPassword,
                password_repeat: data.repeatPassword
            });
            showSuccess(t('profile.passwordChangeSuccess'));
            navigate('/profile');
        } catch {
            showError(t('profile.invalidPassword'));
        }
    };

    return (
        <Page withBottomMenu>
            <Content>
                <PageHeader
                    showBack
                    title={t('profile.changePassword')}
                />
                <StyledPersonalDataForm onSubmit={handleSubmit(onSubmit)}>
                    <ControlledInput
                        name="currentPassword"
                        control={control}
                        label={t('profile.currentPassword')}
                        type="password"
                        fullWidth
                        autoComplete="current-password"
                        showPasswordToggle
                        showPasswordToggleOnlyWhenFilledOrFocused
                        maxLength={MAX_PASSWORD_LENGTH}
                        showErrorText={false}
                    />
                    <ControlledInput
                        name="newPassword"
                        control={control}
                        label={t('profile.newPassword')}
                        type="password"
                        fullWidth
                        autoComplete="new-password"
                        showPasswordToggle
                        showPasswordToggleOnlyWhenFilledOrFocused
                        maxLength={MAX_PASSWORD_LENGTH}
                    />
                    <ControlledInput
                        name="repeatPassword"
                        control={control}
                        label={t('profile.repeatPassword')}
                        type="password"
                        fullWidth
                        autoComplete="new-password"
                        showPasswordToggle
                        showPasswordToggleOnlyWhenFilledOrFocused
                        maxLength={MAX_PASSWORD_LENGTH}
                    />
                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        disabled={!isFormValid || isPending}
                    >
                        {t('profile.save')}
                    </Button>
                </StyledPersonalDataForm>
            </Content>
            <BottomNavigation />
        </Page>
    );
};
