import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import styles from './Button.module.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    /** Visual variant of the button */
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
    /** Size of the button */
    size?: 'sm' | 'md' | 'lg';
    /** Show loading spinner */
    loading?: boolean;
    /** Full width button */
    fullWidth?: boolean;
    /** Icon on the left side */
    leftIcon?: React.ReactNode;
    /** Icon on the right side */
    rightIcon?: React.ReactNode;
}

/**
 * Primary button component for user interactions.
 * 
 * @example
 * ```tsx
 * <Button variant="primary" size="lg" onClick={handleClick}>
 *   Submit
 * </Button>
 * ```
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            children,
            variant = 'primary',
            size = 'md',
            loading = false,
            fullWidth = false,
            leftIcon,
            rightIcon,
            disabled,
            className,
            ...props
        },
        ref
    ) => {
        const isDisabled = disabled || loading;

        return (
            <button
                ref={ref}
                className={clsx(
                    styles.button,
                    styles[variant],
                    styles[size],
                    {
                        [styles.fullWidth]: fullWidth,
                        [styles.loading]: loading,
                        [styles.disabled]: isDisabled,
                    },
                    className
                )}
                disabled={isDisabled}
                aria-busy={loading}
                {...props}
            >
                {loading && (
                    <span className={styles.spinner} aria-hidden="true">
                        <svg
                            className={styles.spinnerIcon}
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                        >
                            <circle
                                className={styles.spinnerCircle}
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                            />
                            <path
                                className={styles.spinnerPath}
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            />
                        </svg>
                    </span>
                )}

                {leftIcon && !loading && (
                    <span className={styles.leftIcon} aria-hidden="true">
                        {leftIcon}
                    </span>
                )}

                <span className={styles.content}>{children}</span>

                {rightIcon && (
                    <span className={styles.rightIcon} aria-hidden="true">
                        {rightIcon}
                    </span>
                )}
            </button>
        );
    }
);

Button.displayName = 'Button';

export default Button;
