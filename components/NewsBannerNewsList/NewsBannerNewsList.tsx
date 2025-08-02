import { AppLink } from '@/shared/ui/AppLink/AppLink';
import styles from './NewsBannerNewsList.module.css';
import { NewsLargeCard } from '@/shared/ui/NewsLargeCard/NewsLargeCard';
import { NewsSmallCard } from '@/shared/ui/NewsSmallCard/NewsSmallCard';

const data = [
    {
        title: 'Заседание с участием проректоров по молодежной политике и воспитательной деятельности',
        content: 'Совет постановил образовательным организациям высшего и среднего профессионального образования продолжить деятельность и использовать накопленный опыт в проведении военно-патриотических мероприятий.',
        url: '?id=99',
        imgUrl: '/content/main-news-photo.png',
        width: 228,
        height: 180
    },
    {
        title: 'Совет ректоров вузов провел заседание в Инновационном бизнес-инкубаторе',
        content: '',
        url: '?id=98',
        imgUrl: '/content/photo1.png',
        width: 228,
        height: 180
    },
    {
        title: 'Внеочередное заседание Совета ректоров вузов Приморского края',
        content: '',
        url: '?id=97',
        imgUrl: '/content/photo2.png',
        width: 228,
        height: 180
    },
    {
        title: 'В ВВГУ состоялось заседание Совета ректоров вузов Приморского края',
        content: '',
        url: '?id=96',
        imgUrl: '',
        width: 228,
        height: 180
    },
    {
        title: 'Совет ректоров вузов Приморского края: опыт ВВГУ нужно перенимать',
        content: '',
        url: '?id=95',
        imgUrl: '/content/photo3.png',
        width: 228,
        height: 180
    },
]

export const NewsBannerNewsList = () => {
    return (
        <div className={styles.container}>
            <div className={styles.titleContainer}>
                <div className={styles.title}>Новости</div>
                <div className={styles.allNews}>
                    <AppLink href={'/news'}>
                        Все новости
                    </AppLink>
                </div>
            </div>
            <NewsLargeCard {...data[0]} />
            <div className={styles.news}>
                <NewsSmallCard {...data[1]} />
                <NewsSmallCard {...data[2]} />
                <NewsSmallCard {...data[3]} />
                <NewsSmallCard {...data[4]} />
            </div>
        </div>
    )
}