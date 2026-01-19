import { SelectChangeEvent } from '@mui/material';

export const createAccountTypeSelectHandler = (
    handleAccountTypeChange: (value: number | '') => void
) => (e: SelectChangeEvent<number | ''>) => {
    const newValue = e.target.value;

    if (newValue === '') {
        handleAccountTypeChange('');

        return;
    }

    const numericValue = typeof newValue === 'number'
        ? newValue
        : Number(newValue);

    if (!isNaN(numericValue)) {
        handleAccountTypeChange(numericValue);
    }
};

export const createLeverageSelectHandler = (
    handleLeverageChange: (value: number) => void
) => (e: SelectChangeEvent<number>) => {
    const newValue = typeof e.target.value === 'number'
        ? e.target.value
        : Number(e.target.value);

    handleLeverageChange(newValue);
};
