import styles from './TwoColumnPage.module.css'
import { metadata } from '@/app/layout';
import { InThisSection } from '@/components/InThisSection/InThisSection';
import { LinkProps } from '@/shared/types';
import { PropsWithChildren } from 'react';

interface TwoColumnPageProps extends PropsWithChildren {
    links: LinkProps[];
    title?: string;
    description?: string;
} ;

export default function TwoColumnPage({ links, children, title, description }: TwoColumnPageProps) {

    if (!!title)
        metadata.title = title;

    if (!!description)
        metadata.description = description;

    return (
        <div>
            <div className={styles.columnsContainer}>
                <section className={styles.left}>
                    {children}
                </section>
                <section className={styles.right}>
                    <InThisSection data={links} />
                </section>
            </div>
        </div>
    )
}