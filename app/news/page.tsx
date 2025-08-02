import styles from './page.module.css'
import { metadata } from '../layout';
import { NewsCard } from '@/shared/ui/NewsCard/NewsCard';
import TwoColumnPage from '@/components/TwoColumnPage/TwoColumnPage';

export default function News() {

  metadata.title = 'Новости и объявления';
  metadata.description = 'Новости и объявления';

  metadata.openGraph!.title = 'Новости и объявления';
  metadata.openGraph!.description = 'Новости и объявления Совета ректоров ВУЗов Приморского края';

  return (
    <div className={styles.contentContainer}>
        <TwoColumnPage links={links}>
          <div className={styles.content}>
            <div className={styles.title}>
              <h3>Новости</h3>
            </div>
            {
              data.map(e =>
                <NewsCard
                  key={e.url}
                  title={e.title}
                  url={e.url}
                  datetime={e.datetime}
                  preview={e.preview}
                  src={e.src}
                />
              )
            }
          </div>
          <div className={styles.paginationContainer}>

          </div>
        </TwoColumnPage>
    </div>
  )
}

const data = [
  {
    title: 'Заседание с участием проректоров по молодежной политике и воспитательной деятельности',
    url: '/news/1',
    datetime: '24.06.2023 г. в 15:00',
    preview: 'Совет постановил  продолжить деятельность и использовать накопленный опыт в проведении военно-патриотических мероприятий.',
    src: '/content/news-preview-1.png'
  },
  {
    title: 'Заседание с участием проректоров по молодежной политике и воспитательной деятельности',
    url: '/news/2',
    datetime: '24.06.2023 г. в 15:00',
    preview: 'Совет постановил  продолжить деятельность и использовать накопленный опыт в проведении военно-патриотических мероприятий.',
    src: '/content/news-preview-1.png'
  },
  {
    title: 'Заседание с участием проректоров по молодежной политике и воспитательной деятельности',
    url: '/news/3',
    datetime: '24.06.2023 г. в 15:00',
    preview: 'Совет постановил  продолжить деятельность и использовать накопленный опыт в проведении военно-патриотических мероприятий.',
    src: '/content/news-preview-1.png'
  },
]

const links = [
  {
    link: 'news',
    title: 'Новости',
  },
  {
    link: 'agendas',
    title: 'Объявления',
  },
]
