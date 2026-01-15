import { useTheme as useMuiTheme, Theme } from '@mui/material/styles';
import './mui-theme.d';

export const useTheme = (): Theme => useMuiTheme();
