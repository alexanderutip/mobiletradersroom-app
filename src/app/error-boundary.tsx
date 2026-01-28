import { Component } from 'react';

import {
    StyledContainer,
    StyledContent,
    StyledTitle,
    StyledMessage
} from './error-boundary/styled';

import type { ErrorBoundaryProps, ErrorBoundaryState } from './types';

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch() {
    }

    render() {
        const { hasError, error } = this.state;
        const { children } = this.props;

        if (hasError) {
            return (
                <StyledContainer>
                    <StyledContent>
                        <StyledTitle variant="h4">
                            Произошла ошибка
                        </StyledTitle>
                        <StyledMessage variant="body1">
                            {error?.message || 'Неизвестная ошибка'}
                        </StyledMessage>
                    </StyledContent>
                </StyledContainer>
            );
        }

        return children;
    }
}
