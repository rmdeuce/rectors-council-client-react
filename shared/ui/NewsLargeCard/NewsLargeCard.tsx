'use client'
import styles from './NewsLargeCard.module.css';
import { AppLink } from '../AppLink/AppLink';
import { AppImage } from '../AppImage/AppImage';

type NewsLargeCardProps = {
    title: string;
    content: string;
    url: string;
    imgUrl: string;
}

export const NewsLargeCard = ({ title, content, url, imgUrl }: NewsLargeCardProps) => {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <div className={styles.title}>
                    {title}
                </div>
                <div className={styles.text}>
                    {content}
                </div>
                <div className={styles.footer}>
                    <AppLink href={url}>
                        <div className={styles.moreLink}>
                            Читать далее
                        </div>
                    </AppLink>
                </div>
            </div>
            <div className={styles.image}>
                <AppImage
                    src={imgUrl}
                    alt={'Изображение новости'}
                    width={460}
                    height={392}
                />
            </div>
        </div>
    )
}