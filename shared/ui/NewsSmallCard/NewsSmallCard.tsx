'use client'
import { AppImage } from '../AppImage/AppImage';
import { AppLink } from '../AppLink/AppLink';
import styles from './NewsSmallCard.module.css';

type NewsSmallCardProps = {
    title: string;
    url: string;
    imgUrl: string;
    width: number;
    height: number;
}

export const NewsSmallCard = ({ title, url, imgUrl, width, height }: NewsSmallCardProps) => {
    return (
        <AppLink href={url}>
            <div className={styles.container}>
                <div className={styles.content}>
                    {title}
                </div>
                <div className={styles.imageWrapper}>
                    <AppImage
                        className={styles.image}
                        src={imgUrl}
                        alt={'Изображение новости'}
                        width={width}
                        height={height}
                    />
                </div>
            </div>
        </AppLink>
    )
}