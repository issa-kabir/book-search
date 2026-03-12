import { render, screen } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';
import { describe, it, expect } from 'vitest';
import { SkeletonResults } from './SkeletonResults';
import { theme } from '../../theme';

function renderSkeletonResults() {
    return render(
        <ThemeProvider theme={theme}>
            <SkeletonResults />
        </ThemeProvider>,
    );
}

describe('SkeletonResults', () => {
    it('renders 4 skeleton rows', () => {
        renderSkeletonResults();
        const rows = document.querySelectorAll('[style*="animation-delay"]');
        expect(rows).toHaveLength(4);
    });

    it('applies staggered animation delays to each row', () => {
        renderSkeletonResults();
        const rows = Array.from(document.querySelectorAll('[style*="animation-delay"]'));
        expect(rows[0]).toHaveStyle('animation-delay: 0s');
        expect(rows[1]).toHaveStyle('animation-delay: 0.08s');
        expect(rows[2]).toHaveStyle('animation-delay: 0.16s');
        expect(rows[3]).toHaveStyle('animation-delay: 0.24s');
    });

    it('renders without crashing', () => {
        const { container } = renderSkeletonResults();
        expect(container.firstChild).toBeInTheDocument();
    });

    it('renders no interactive elements', () => {
        renderSkeletonResults();
        expect(screen.queryByRole('button')).not.toBeInTheDocument();
        expect(screen.queryByRole('link')).not.toBeInTheDocument();
    });
});
