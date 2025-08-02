'use client'
import { AppImage } from '../AppImage/AppImage';
import { AppLink } from '../AppLink/AppLink';
import styles from './NewsCard.module.css';

type NewsCardProps = {
    title: string;
    url: string;
    datetime: string;
    preview: string;
    src: string;
}

export const NewsCard = ({ title, url, datetime, preview, src }: NewsCardProps) => {
    return (
        <AppLink href={url}>
            <article className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.title}>
                        <h4>{title}</h4>
                    </div>
                    <div className={styles.datetime}>
                        <p>{datetime}</p>
                    </div>
                    <div className={styles.preview}>
                        <p>{preview}</p>
                    </div>
                </div>
                <div className={styles.imageContainer}>
                    <AppImage
                        className={styles.image}
                        src={src}
                        width={540}
                        height={330}
                        alt='Иллюстрация новости'
                    />
                </div>
            </article>
        </AppLink>
    )
}