import { AppLink } from '@/shared/ui/AppLink/AppLink';
import styles from './NewsBannerAgendaLink.module.css';

type NewsBannerAgendaLinkProps = {
    title: string;
    content: string;
    url: string;
}

export const NewsBannerAgendaLink = ({ title, content, url }: NewsBannerAgendaLinkProps) => {
    return (
        <div className={styles.container}>
            <div className={styles.title}>
                <h5>{title}</h5>
            </div>
            <div className={styles.content}>
                <AppLink href={url}>
                    <div>
                        {content}
                    </div>
                </AppLink>
            </div>
        </div>
    )
}