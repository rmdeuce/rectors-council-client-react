'use client'
import { IDocumentData } from '@/shared/types';
import { AppLink } from '../AppLink/AppLink';
import styles from './LinkFile.module.css';
import { classNames } from '@/shared/functions/classNames';

const getIconStyle = (doctype: string) => {

    let result = '';

    switch(doctype){
        case 'doc':
            result = styles.blueIcon;
            break;
        case 'docx':
            result = styles.blueIcon;
            break;
        case 'pdf':
            result = styles.redIcon;
            break;
        case 'pptx':
            result = styles.orangeIcon;
            break;
        default:
            result = styles.grayIcon;           
    }

    return result;
}

export const LinkFile = ({ url, name, date }: IDocumentData) => {

    const arr = url.split('.');
    const fileType = arr[arr.length - 1];

    return (
        <div className={styles.container}>
            <AppLink href={url} target='_blank'>
                <div className={styles.contentWrapper}>
                    <div className={classNames(styles.icon, {}, [getIconStyle(fileType)])}>
                        {fileType.toUpperCase()}
                    </div>
                    <div className={styles.name}>
                        {name}
                    </div>
                    <div className={styles.date}>
                        {date}
                    </div>
                </div>
            </AppLink>
        </div>
    )
}