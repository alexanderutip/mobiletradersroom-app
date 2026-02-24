import { zodResolver } from '@hookform/resolvers/zod';
import { PhotoCamera as PhotoCameraIcon } from '@mui/icons-material';
import { useRef, useState, useEffect } from 'react';
import { Controller, useForm } from 'react-hook-form';

import { BottomNavigation } from 'widgets/bottom-navigation';

import { useCountriesQuery } from 'entities/country';
import { useAccountInfoQuery, useUpdateAccountInfoMutation } from 'entities/profile';

import { MILLISECONDS_PER_SECOND } from 'shared/constants/api';
import { ControlledInput } from 'shared/lib/forms';
import { useTranslation } from 'shared/lib/i18n';
import { useNotification } from 'shared/lib/notifications';
import { Button, Input } from 'shared/ui';
import { PageHeader } from 'shared/ui/page-header';
import { Page, Content } from 'shared/ui/page-layout';

import {
    AVATAR_MAX_SIZE_BYTES,
    COUNTRY_NAME_EXCLUDED,
    GENDER_API_FEMALE,
    GENDER_API_MALE,
    GENDER_API_NOT_SPECIFIED
} from './lib/constants';
import {
    DEFAULT_BIRTH_DATE,
    DEFAULT_GENDER,
    ISO_DATE_STRING_LENGTH,
    MIN_AGE_YEARS,
    personalDataSchema,
    type PersonalDataFormValues
} from './lib/personal-data-schema';

import {
    StyledPersonalDataForm,
    StyledAvatarBlock,
    StyledAvatarWrapper,
    StyledAvatarImage,
    StyledAvatarPlaceholderLarge,
    StyledCameraButton,
    StyledFormControl,
    StyledInputLabel,
    StyledSelect,
    StyledMenuItem
} from './styled';

const GENDER_FORM_TO_API: Record<PersonalDataFormValues['gender'], number> = {
    not_specified: GENDER_API_NOT_SPECIFIED,
    male: GENDER_API_MALE,
    female: GENDER_API_FEMALE
};

const AVATAR_ACCEPTED_TYPES = ['image/jpeg', 'image/png'];

function fileToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ''));
        reader.onerror = () => reject(reader.error);
        reader.readAsDataURL(file);
    });
}

export const ProfilePersonalDataPage = () => {
    const { t } = useTranslation();
    const { showError } = useNotification();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { data: accountInfo, isLoading: isAccountLoading } = useAccountInfoQuery();
    const { data: countries = [] } = useCountriesQuery();
    const updateAccountInfoMutation = useUpdateAccountInfoMutation();

    const accountCountry = accountInfo?.country ?? '';
    const accountAddress = accountInfo?.address ?? '';
    const avatarUrl = accountInfo?.avatar;

    const { control, handleSubmit, reset } = useForm<PersonalDataFormValues>({
        resolver: zodResolver(personalDataSchema),
        defaultValues: {
            firstName: '',
            lastName: '',
            dateOfBirth: DEFAULT_BIRTH_DATE,
            gender: DEFAULT_GENDER,
            country: '',
            address: ''
        },
        mode: 'onChange'
    });

    useEffect(() => {
        if (accountInfo) {
            reset({
                firstName: accountInfo.first_name ?? '',
                lastName: accountInfo.second_name ?? '',
                dateOfBirth: DEFAULT_BIRTH_DATE,
                gender: DEFAULT_GENDER,
                country: accountCountry || '',
                address: accountAddress || ''
            });
        }
    }, [accountInfo, accountCountry, accountAddress, reset]);

    const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
    const avatarFileRef = useRef<File | null>(null);
    const handleAvatarClick = () => fileInputRef.current?.click();
    const avatarPreviewRef = useRef<string | null>(null);
    const handleAvatarFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = '';

        if (!file) {
            return;
        }

        if (!AVATAR_ACCEPTED_TYPES.includes(file.type)) {
            showError(t('profile.avatarInvalidFormat'));

            return;
        }
        if (file.size > AVATAR_MAX_SIZE_BYTES) {
            showError(t('profile.avatarFileTooBig'));

            return;
        }

        if (avatarPreviewRef.current) {
            URL.revokeObjectURL(avatarPreviewRef.current);
        }
        avatarPreviewRef.current = URL.createObjectURL(file);
        setAvatarPreview(avatarPreviewRef.current);
        avatarFileRef.current = file;
    };

    useEffect(() => () => {
        if (avatarPreviewRef.current) {
            URL.revokeObjectURL(avatarPreviewRef.current);
        }
    }, []);

    const countryOptions = countries.filter((c) => c.name !== COUNTRY_NAME_EXCLUDED);
    const displayAvatar = avatarPreview ?? avatarUrl ?? null;

    const maxBirthDate = (() => {
        const d = new Date();
        d.setFullYear(d.getFullYear() - MIN_AGE_YEARS);

        return d.toISOString().slice(0, ISO_DATE_STRING_LENGTH);
    })();

    const handlePersonalDataSubmit = async (data: PersonalDataFormValues) => {
        const countryByName = countryOptions.find((c) => c.name === data.country);
        const countryCode = countryByName?.code ?? undefined;
        const dateOfBirthUnix = Math.floor(
            new Date(data.dateOfBirth).getTime() / MILLISECONDS_PER_SECOND
        );

        let avatarPayload: string | undefined;
        if (avatarFileRef.current) {
            const file = avatarFileRef.current;
            if (!AVATAR_ACCEPTED_TYPES.includes(file.type)) {
                showError(t('profile.avatarInvalidFormat'));

                return;
            }
            try {
                avatarPayload = await fileToDataUrl(file);
            } catch {
                showError(t('profile.avatarReadError'));

                return;
            }
        }

        updateAccountInfoMutation.mutate({
            first_name: data.firstName,
            second_name: data.lastName,
            date_of_birth: dateOfBirthUnix,
            gender: GENDER_FORM_TO_API[data.gender],
            ...(countryCode && { country: countryCode }),
            ...(data.address !== undefined && data.address !== '' && { address: data.address }),
            ...(avatarPayload && { avatar: avatarPayload })
        });
    };

    return (
        <Page withBottomMenu>
            <Content>
                <PageHeader
                    showBack
                    title={t('profile.personalData')}
                />
                <StyledPersonalDataForm onSubmit={handleSubmit(handlePersonalDataSubmit)}>
                    <StyledAvatarBlock>
                        <StyledAvatarWrapper>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/jpeg,image/png"
                                style={{ display: 'none' }}
                                onChange={handleAvatarFileChange}
                                aria-label={t('profile.avatar')}
                            />
                            {displayAvatar ? (
                                <StyledAvatarImage
                                    src={displayAvatar}
                                    alt=""
                                />
                            ) : (
                                <StyledAvatarPlaceholderLarge>
                                    {t('profile.avatar')}
                                </StyledAvatarPlaceholderLarge>
                            )}
                            <StyledCameraButton
                                type="button"
                                onClick={handleAvatarClick}
                                size="small"
                                aria-label={t('profile.avatar')}
                            >
                                <PhotoCameraIcon />
                            </StyledCameraButton>
                        </StyledAvatarWrapper>
                    </StyledAvatarBlock>

                    <Input
                        label={t('profile.email')}
                        value={accountInfo?.email ?? ''}
                        readOnly
                        readOnlyStyle
                        fullWidth
                    />

                    <ControlledInput
                        name="firstName"
                        control={control}
                        label={t('profile.firstName')}
                        type="text"
                        fullWidth
                        autoComplete="given-name"
                    />

                    <ControlledInput
                        name="lastName"
                        control={control}
                        label={t('profile.lastName')}
                        type="text"
                        fullWidth
                        autoComplete="family-name"
                    />

                    <Controller
                        name="dateOfBirth"
                        control={control}
                        render={({ field, fieldState }) => {
                            const handleDateChange = field.onChange;
                            const handleDateBlur = field.onBlur;

                            return (
                                <Input
                                    label={t('profile.dateOfBirth')}
                                    type="date"
                                    fullWidth
                                    value={field.value}
                                    onChange={handleDateChange}
                                    onBlur={handleDateBlur}
                                    error={fieldState.error?.message ? t(fieldState.error.message) : undefined}
                                    max={maxBirthDate}
                                />
                            );
                        }}
                    />

                    <Controller
                        name="gender"
                        control={control}
                        render={({ field }) => {
                            const handleGenderChange = (e: { target: { value: unknown } }) => {
                                field.onChange(e.target.value);
                            };

                            return (
                                <StyledFormControl
                                    fullWidth
                                    variant="outlined"
                                >
                                    <StyledInputLabel id="personal-data-gender-label">
                                        {t('profile.gender')}
                                    </StyledInputLabel>
                                    <StyledSelect
                                        labelId="personal-data-gender-label"
                                        value={field.value}
                                        onChange={handleGenderChange}
                                        label={t('profile.gender')}
                                    >
                                        <StyledMenuItem value="not_specified">
                                            {t('profile.genderNotSpecified')}
                                        </StyledMenuItem>
                                        <StyledMenuItem value="male">
                                            {t('profile.genderMale')}
                                        </StyledMenuItem>
                                        <StyledMenuItem value="female">
                                            {t('profile.genderFemale')}
                                        </StyledMenuItem>
                                    </StyledSelect>
                                </StyledFormControl>
                            );
                        }}
                    />

                    <Controller
                        name="country"
                        control={control}
                        render={({ field }) => {
                            const handleCountryChange = (e: { target: { value: unknown } }) => {
                                field.onChange(e.target.value);
                            };

                            return (
                                <StyledFormControl
                                    fullWidth
                                    variant="outlined"
                                >
                                    <StyledInputLabel id="personal-data-country-label">
                                        {t('profile.country')}
                                    </StyledInputLabel>
                                    <StyledSelect
                                        labelId="personal-data-country-label"
                                        value={field.value}
                                        onChange={handleCountryChange}
                                        label={t('profile.country')}
                                    >
                                        <StyledMenuItem value="">
                                            <em>—</em>
                                        </StyledMenuItem>
                                        {countryOptions.map((c) => (
                                            <StyledMenuItem
                                                key={c.id}
                                                value={c.name}
                                            >
                                                {c.name}
                                            </StyledMenuItem>
                                        ))}
                                    </StyledSelect>
                                </StyledFormControl>
                            );
                        }}
                    />

                    <ControlledInput
                        name="address"
                        control={control}
                        label={t('profile.address')}
                        type="text"
                        fullWidth
                        autoComplete="street-address"
                    />

                    <Button
                        type="submit"
                        variant="primary"
                        fullWidth
                        disabled={isAccountLoading || updateAccountInfoMutation.isPending}
                    >
                        {t('profile.save')}
                    </Button>
                </StyledPersonalDataForm>
            </Content>
            <BottomNavigation />
        </Page>
    );
};
