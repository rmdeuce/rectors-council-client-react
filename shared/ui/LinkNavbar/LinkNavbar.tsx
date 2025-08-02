import { classNames } from "@/shared/functions/classNames";
import { AppLink } from "../AppLink/AppLink";
import styles from './LinkNavbar.module.css';

type LinkNavbarProps = {
    href: string;
    isActive: boolean;
    title: string;
}

export const LinkNavbar = ({ href, isActive, title }: LinkNavbarProps) => {

    return (
        <div className={classNames(styles.linkContainer, {}, isActive ? [styles.isActive] : [''])}>
            <AppLink
                href={href}
                className={styles.link}
            >
                {title}
            </AppLink>
        </div>
    )
}