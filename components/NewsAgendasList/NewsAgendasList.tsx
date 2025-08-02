import { AppLink } from '@/shared/ui/AppLink/AppLink';
import { NewsBannerAgendaLink } from '@/components/NewsBannerAgendaLink/NewsBannerAgendaLink';
import styles from './NewsAgendasList.module.css';

const agendas = [
    {
        title: '24.06.2023 г. в 15:00',
        content: 'Заседание Совета ректоров на базе МГУ им. адм. Невельского',
        url: '?id=1'
    },
    {
        title: '14.06.2023 г. в 14:30',
        content: 'Заседание с участием проректоров по молодежной политике',
        url: '?id=3'
    },
    {
        title: '27.05.2023 г. в 14:30',
        content: 'Заседание совета ректоров вузов Приморского края',
        url: '?id=2'
    },
    {
        title: '13.04.2023 г. в 14:30',
        content: 'Внеочередное заседание Совета ректоров вузов Приморского края',
        url: '?id=1'
    },
];

export const NewsAgendasList = () => {
    return (
        <div className={styles.container}>
            <div className={styles.agendasList}>
                <div className={styles.agendasTitle}>
                    <h4>Объявления</h4>
                </div>
                <div className={styles.agendasLinks}>
                    {
                        agendas.map((agenda) =>
                            <NewsBannerAgendaLink key={agenda.url} {...agenda} />
                        )
                    }
                </div>
                <div className={styles.agendasFooter}>
                    <AppLink href={'/news'}>
                        Все объявления
                    </AppLink>
                </div>
            </div>
        </div>
    )
}