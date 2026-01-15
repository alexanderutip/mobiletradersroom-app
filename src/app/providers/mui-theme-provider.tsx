import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';

import theme from 'shared/lib/theme/theme';

export const MuiThemeProvider = ({ children }: { children: React.ReactNode }) => (
    <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
    </ThemeProvider>
);
