import { AboutBanner } from '@/components/AboutBanner/AboutBanner'
import styles from './page.module.css'
import { NewsBanner } from '@/components/NewsBanner/NewsBanner'
import { MaterialsBanner } from '@/components/MaterialsBanner/MaterialsBanner'

export default function Home() {

  return (
    <div className={styles.contentContainer}>
      <AboutBanner />
      <div className={styles.centralContainer}>
        <div className={styles.content}>
          <NewsBanner />
          <MaterialsBanner />
        </div>
      </div>
    </div>
  )
}
