import styles from './page.module.css'
import { metadata } from '../layout';

export default function Plans() {

  metadata.title = 'Планы работ';
  metadata.description = 'Планы работ';

  metadata.openGraph!.title = 'Планы работ';
  metadata.openGraph!.description = 'Планы работ Совета ректоров ВУЗов Приморского края';

  return (
    <div className={styles.contentContainer}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', height: 500}}>
        <h1>Страница в разработке</h1>
      </div>
    </div>
  )
}
