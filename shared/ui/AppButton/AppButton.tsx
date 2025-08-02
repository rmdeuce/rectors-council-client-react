import { classNames } from '@/shared/functions/classNames';
import styles from './AppButton.module.css';
import { ButtonHTMLAttributes } from 'react';

interface AppButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    className: string;
    children?: React.ReactNode;
}

export const AppButton = (props: AppButtonProps) => {
    const { className, children, ...other } = props;

    return (
        <button
            className={classNames(styles.button, {}, [className])}
            {...other}
        >
            {children}
        </button>
    )
}