import styles from './page.module.css'
import { metadata } from '../layout';

export default function Search() {

  metadata.title = 'Поиск';
  metadata.description = 'Поиск';

  metadata.openGraph!.title = 'Поиск';
  metadata.openGraph!.description = 'Поиск';

  return (
    <div className={styles.contentContainer}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 500}}>
        <h1>Страница в разработке</h1>
      </div>
    </div>
  )
}
