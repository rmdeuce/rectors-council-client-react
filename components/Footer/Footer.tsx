import { AppLink } from '@/shared/ui/AppLink/AppLink';
import styles from './Footer.module.css';
import { routes } from '@/shared/configs/routes';

export const Footer = () => {

    const date = new Date().getFullYear();

    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.left}>
                    <div className={styles.title}>
                        Меню
                    </div>
                    <div className={styles.menu}>
                        {
                            routes.map(route => 
                                <AppLink
                                    key={route.link}
                                    href={route.link}>
                                    {route.title}
                                </AppLink>
                            )
                        }
                    </div>
                </div>
                <div className={styles.right}>
                    <div className={styles.title}>
                        Контакты
                    </div>
                    <div className={styles.contacts}>
                        <div className={styles.contactRow}>
                            <div>
                                <img src='./fi-rs-phone-call.png' alt='Иконка тел. звонка' />
                            </div>
                            <div>                      
                                <AppLink href={'tel:+79149670117'}>
                                    <span>+7 914 967 01 17</span>
                                </AppLink>
                            </div>
                        </div>
                        <div className={styles.contactRow}>
                            <div>
                                <img src='./fi-rs-envelope.png' alt='Иконка эл. почты' />
                            </div>
                            <div>
                                <AppLink href={'mailto:sovetrektorovpk@mail.ru'}>
                                    <span className={styles.link}>sovetrektorovpk@mail.ru</span>
                                </AppLink>
                            </div>
                        </div>
                        <div className={styles.contactRow}>
                            <div>
                                <img src='./fi-rs-marker.png' alt='Иконка метоположения' />
                            </div>
                            <div>
                                692000 Россия, Приморский край, г. Владивосток
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={styles.copyright}>
                {`© ${date} Совет ректоров вузов Приморского Края`}
            </div>
        </div>
    )
}