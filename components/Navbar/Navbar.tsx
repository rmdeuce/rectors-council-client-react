'use client'
import { LinkNavbar } from '@/shared/ui/LinkNavbar/LinkNavbar';
import styles from './Navbar.module.css';
import { usePathname } from 'next/navigation';
import { AppButton } from '@/shared/ui/AppButton/AppButton';
import { AppLink } from '@/shared/ui/AppLink/AppLink';
import { routes } from '@/shared/configs/routes';
import { useState } from 'react';

export const Navbar = () => {
    const pathname = usePathname();
    const [isShowMenu, setIsShowMenu] = useState(false);

    const showDropdownMenu = () => {
        setIsShowMenu(!isShowMenu);
    }

    return (
        <div className={styles.container}>
            <nav className={styles.linksContainer}>
                {
                    routes.map((route) =>
                        <LinkNavbar
                            key={route.link}
                            href={route.link}
                            title={route.title}
                            isActive={route.link == pathname}
                        />
                    )
                }
            </nav>
            <div className={styles.linksDropdown}>
                <AppButton
                    className={styles.linksDropdownButton}
                    title='Меню'
                    onClick={showDropdownMenu}
                >
                    <div className={styles.dropdownButtonIconContainer}>
                        <div className={styles.whiteLine}></div>
                        <div className={styles.whiteLine}></div>
                        <div className={styles.whiteLine}></div>
                    </div>
                </AppButton>
                {
                    isShowMenu
                    &&
                    <nav className={styles.dropdownContent}>
                        {
                            routes.map((route) =>
                                <LinkNavbar
                                    key={route.link}
                                    href={route.link}
                                    title={route.title}
                                    isActive={route.link == pathname}
                                />
                            )
                        }
                    </nav>
                }
            </div>
            <div className={styles.searchContainer}>
                <AppLink
                    href={'search'}
                    className={styles.buttonContentWrapper}
                >
                    <AppButton
                        className={styles.searchButton}
                        title='Поиск'
                    >
                        <div className={styles.searchLinkContainer}>
                            
                                <div className={styles.searchIcon}>
                                    <img src='/icon-search.png' alt='Иконка поиска' />
                                </div>
                                <div className={styles.searchTitle}>                 
                                        Поиск
                                </div>                           
                        </div>
                    </AppButton>
                </AppLink>
            </div>
        </div>
    )
}