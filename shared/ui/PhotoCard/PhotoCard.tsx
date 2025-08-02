'use client'
import styles from './PhotoCard.module.css';

type blockProps = {
    width: number,
    height: number,
    backgroundColorRight: string,
    borderRight?: string,
    shadowRight?: string,
    backgroundColorLeft: string,
    borderLeft?: string,
    shadowLeft?: string,
    imageSrc: string,
    alt: string
}

export const PhotoCard = (props: blockProps) => {

    const {
        width,
        height,
        backgroundColorRight,
        borderRight,
        shadowRight,
        backgroundColorLeft,
        borderLeft,
        shadowLeft,
        imageSrc,
        alt
    } = {...props};

    const blockWidth = width - width / 5;
    const blockHeight = height - height / 5;

    return (
        <div
            style={{
                width: width,
                height: height
            }} 
            className={styles.photoContainer}>
            <div
                style={{
                    width: blockWidth,
                    height: blockHeight,
                    backgroundColor: backgroundColorRight,
                    border: borderRight || 'none',
                    boxShadow: shadowRight || 'none'
                }}
                className={styles.rightBlock}>                
            </div>
            <div
                style={{
                    width: blockWidth,
                    height: blockHeight,
                    backgroundColor: backgroundColorLeft,
                    border: borderLeft || 'none',
                    boxShadow: shadowLeft || 'none'
                }}
                className={styles.leftBlock}>
            </div>
            <div
                style={{
                    left: width / 10,
                    top: height / 10
                }}
                className={styles.photo}>
                <img
                    src={imageSrc}
                    width={blockWidth}
                    height={blockHeight}
                    alt={alt}
                />
            </div>
        </div>
    )
}