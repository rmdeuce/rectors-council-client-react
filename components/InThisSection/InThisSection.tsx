'client'
import { AppLink } from '@/shared/ui/AppLink/AppLink';
import styles from './InThisSection.module.css';
import { LinkProps } from '@/shared/types';

type InThisSectionProps = {
    data: LinkProps[];
}

export const InThisSection = (props: InThisSectionProps) => {
    
    const { data } = props;

    return (
        <div className={styles.container}>
            <h4>В этом разделе</h4>
            <div className={styles.titleBorderBottom}>
                <span></span><span></span><span></span>
            </div>
            <nav className={styles.content}>
                {data.map(e =>
                    <div key={e.link} className={styles.linkWrapper}>
                        <AppLink href={e.link}>
                            {e.title}
                        </AppLink>
                    </div>
                )}
            </nav>
        </div>
    )
}