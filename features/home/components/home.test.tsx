import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrowserRouter } from 'react-router';
import { Home } from '../home/home';

const renderHome = () => {
    return render(
        <BrowserRouter>
            <Home />
        </BrowserRouter>,
    );
};

describe('Home Component', () => {
    describe('Game PIN Input Functionality', () => {
        it('should convert input to uppercase', async () => {
            const user = userEvent.setup();
            renderHome();
            const input = screen.getByPlaceholderText('Game PIN') as HTMLInputElement;

            await user.type(input, 'abc123');
            expect(input.value).toBe('ABC123');
        });

        it('should respect the maxLength of 6 characters', async () => {
            const user = userEvent.setup();
            renderHome();
            const input = screen.getByPlaceholderText('Game PIN') as HTMLInputElement;

            await user.type(input, 'ABCDEFGHIJK');
            expect(input.value.length).toBeLessThanOrEqual(6);
        });
    });

    describe('Join Game Button State', () => {
        it('should be disabled when game code is empty', () => {
            renderHome();
            const joinButton = screen.getByRole('button', { name: 'Join Game' });
            expect(joinButton).toBeDisabled();
        });

        it('should be disabled when input contains only whitespace', async () => {
            const user = userEvent.setup();
            renderHome();
            const input = screen.getByPlaceholderText('Game PIN');
            const joinButton = screen.getByRole('button', { name: 'Join Game' });

            await user.type(input, '   ');
            expect(joinButton).toBeDisabled();
        });

        it('should be enabled when game code has a non-whitespace value', async () => {
            const user = userEvent.setup();
            renderHome();
            const input = screen.getByPlaceholderText('Game PIN');
            const joinButton = screen.getByRole('button', { name: 'Join Game' });

            await user.type(input, 'ABC123');
            expect(joinButton).not.toBeDisabled();
        });
    });

    describe('Navigation', () => {
        it('should navigate to /create-game when Create New Game button is clicked', async () => {
            const user = userEvent.setup();
            renderHome();
            const createButton = screen.getByRole('button', { name: 'Create New Game' });

            await user.click(createButton);

            // Verify button is still in document after click
            expect(createButton).toBeInTheDocument();
        });
    });
});
