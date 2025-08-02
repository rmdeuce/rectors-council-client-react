import styles from './NewsBanner.module.css';
import { NewsAgendasList } from '../NewsAgendasList/NewsAgendasList';
import { NewsBannerNewsList } from '../NewsBannerNewsList/NewsBannerNewsList';

export const NewsBanner = () => {
    return (
        <div className={styles.container}>
            <NewsBannerNewsList />
            <NewsAgendasList />
        </div>
    )
}