'use client'
import { IDocumentData } from '@/shared/types';
import styles from './MaterialsCard.module.css';
import { AppImage } from '@/shared/ui/AppImage/AppImage';
import { AppLink } from '@/shared/ui/AppLink/AppLink';
import { LinkFile } from '@/shared/ui/LinkFile/LinkFile';

type MaterialsCardProps = {
    title: string;
    urlAll: string;
    documents: IDocumentData[];
}

export const MaterialsCard = ({ title, urlAll, documents }: MaterialsCardProps) => {
    return (
        <div className={styles.container}>
            <div className={styles.title}>
                <div>
                    {title}
                </div>
            </div>
            <div className={styles.documents}>
                {
                    documents.map((doc) =>
                        <LinkFile key={doc.name} {...doc} />
                    )
                }
            </div>
            <div className={styles.footer}>
                <AppLink href={urlAll}>
                    <span>Все материалы</span>
                    <span>
                        <AppImage
                            src={'/arrow-right.png'}
                            alt={'Все материалы'}
                            width={16}
                            height={9}
                        />
                    </span> 
                </AppLink>
            </div>
        </div>
    )
}