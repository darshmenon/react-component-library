import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
    parameters: {
        layout: 'centered',
        docs: {
            description: {
                component: 'Primary button component for user interactions.',
            },
        },
    },
    tags: ['autodocs'],
    argTypes: {
        variant: {
            control: 'select',
            options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
            description: 'Visual variant of the button',
        },
        size: {
            control: 'select',
            options: ['sm', 'md', 'lg'],
            description: 'Size of the button',
        },
        loading: {
            control: 'boolean',
            description: 'Show loading spinner',
        },
        disabled: {
            control: 'boolean',
            description: 'Disable the button',
        },
        fullWidth: {
            control: 'boolean',
            description: 'Make button full width',
        },
    },
};

export default meta;
type Story = StoryObj<typeof meta>;

// Primary variant
export const Primary: Story = {
    args: {
        children: 'Primary Button',
        variant: 'primary',
    },
};

// Secondary variant
export const Secondary: Story = {
    args: {
        children: 'Secondary Button',
        variant: 'secondary',
    },
};

// Outline variant
export const Outline: Story = {
    args: {
        children: 'Outline Button',
        variant: 'outline',
    },
};

// Ghost variant
export const Ghost: Story = {
    args: {
        children: 'Ghost Button',
        variant: 'ghost',
    },
};

// Danger variant
export const Danger: Story = {
    args: {
        children: 'Delete',
        variant: 'danger',
    },
};

// Sizes
export const Small: Story = {
    args: {
        children: 'Small',
        size: 'sm',
    },
};

export const Medium: Story = {
    args: {
        children: 'Medium',
        size: 'md',
    },
};

export const Large: Story = {
    args: {
        children: 'Large',
        size: 'lg',
    },
};

// Loading state
export const Loading: Story = {
    args: {
        children: 'Loading...',
        loading: true,
    },
};

// Disabled state
export const Disabled: Story = {
    args: {
        children: 'Disabled',
        disabled: true,
    },
};

// With icons
export const WithLeftIcon: Story = {
    args: {
        children: 'Download',
        leftIcon: (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z" />
            </svg>
        ),
    },
};

// All variants showcase
export const AllVariants: Story = {
    render: () => (
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger">Danger</Button>
        </div>
    ),
};
