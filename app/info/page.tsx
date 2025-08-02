import styles from './page.module.css'
import { metadata } from '../layout';

export default function Info() {

  metadata.title = 'Информация';
  metadata.description = 'Информация';

  metadata.openGraph!.title = 'Информация';
  metadata.openGraph!.description = 'Информация о Совете ректоров ВУЗов Приморского края';

  return (
    <div className={styles.contentContainer}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 500}}>
        <h1>Страница в разработке</h1>
      </div>
    </div>
  )
}
