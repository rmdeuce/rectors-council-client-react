import { AppLink } from '@/shared/ui/AppLink/AppLink';
import styles from './Header.module.css';
import { Navbar } from '../Navbar/Navbar';

export const Header = () => {
    return (
        <header className={styles.container}>
            <div className={styles.topLine}>
                <div className={styles.contact}>Связаться &nbsp; <AppLink href={'mailto:sovetrektorovpk@mail.ru'}>sovetrektorovpk@mail.ru</AppLink></div>
            </div>
            <div className={styles.title}>
                <div className={styles.logo}>                    
                    <img
                        src={'/logo.png'}
                        width={125}
                        height={87}
                        alt='Герб Приморского края'
                    />
                    <div className={styles.logoTitle}>
                        Совет ректоров вузов Приморского края
                    </div>
                </div>
            </div>
            <Navbar />
        </header>
    )
}