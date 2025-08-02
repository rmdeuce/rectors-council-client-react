import { classNames } from '@/shared/functions/classNames';
import styles from './AppLink.module.css';
import Link, { LinkProps } from 'next/link';

interface AppLinkProps extends LinkProps {
    className?: string;
    children?: React.ReactNode;
    target?: '_blank';
}

export const AppLink = (props: AppLinkProps) => {

    const { href, className, children, target, ...other } = props;

    return (
        <Link
            className={classNames(styles.AppLink, {}, [className || ''])}
            href={href}
            {...other}
        >
            {children}
        </Link>
    )
}