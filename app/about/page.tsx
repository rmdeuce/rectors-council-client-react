import styles from './page.module.css'
import { metadata } from '../layout';
import { InThisSection } from '@/components/InThisSection/InThisSection';
import { PresidentCard } from '@/components/PresidentCard/PresidentCard';
import { GoalsCard } from '@/components/GoalsCard/GoalsCard';

export default function About() {

  metadata.title = 'О Совете';
  metadata.description = 'Информация о Совете ректоров ВУЗов Приморского края';

  metadata.openGraph!.title = 'О Совете';
  metadata.openGraph!.description = 'Информация о Совете ректоров ВУЗов Приморского края';

  return (
    <div className={styles.contentContainer}>
      <div className={styles.columnsContainer}>
        <div className={styles.leftColumn}>
          <div className={styles.titleContainer}>
            <h3>О Совете ректоров вузов Приморского края</h3>
          </div>
          <div className={styles.logoContainer}>
            <div>
              <img
                  src={'/logo_big.png'}
                  width={352}
                  height={352}
                  alt='Герб Приморского края'
              />
            </div>
            <div className={styles.verticalAlignLogo}>
              <img
                  src={'/logo_rsr.png'}
                  width={330}
                  height={330}
                  alt='Логотип российского Совета ректоров'
              />
            </div>
          </div>
          <div className={styles.textPreview}>
            <p>
              Совет ректоров высших учебных заведений Приморского края — государственно-общественный орган управления высшим и послевузовским профессиональным образованием, входит в Российский союз ректоров. 
            </p>
            <p>
              Совет ректоров занимается координацией связей высших учебных заведений Приморского края и развитием системы социального партнерства с региональными органами государственной власти, научно-образовательным сообществом и бизнес-структурами. Совет готовит предложения и рекомендации по развитию законодательства в области образования, развивает системы отбора, подготовки и привлечения к научной деятельности талантливой молодежи, поддержки научного творчества школьников, студентов и молодых ученых и выполняет другие уставные задачи Российского Союза ректоров.
            </p>
            <p>
              В состав Совета ректоров входят ректоры (руководители), президенты государственных высших учебных заведений региона независимо от ведомственной принадлежности, расположенных на территории Приморского края.
            </p>
          </div>
        </div>
        <div className={styles.rightColumn}>
          <InThisSection data={data} />
        </div>
      </div>
      <div>
        <PresidentCard />
      </div>
      <div className={styles.goalsContainer}>
        <GoalsCard />
      </div>
    </div>
  )
}

const data = [
  {
    link: 'sostav',
    title: 'Состав совета',
  },
  {
    link: 'sostav-po-nauke',
    title: 'Состав совета проректоров по научно-инновационной деятельности ',
  },
  {
    link: 'sostav-po-uchebe',
    title: 'Состав совета проректоров по учебно-воспитательной работе',
  },
  {
    link: 'vuzi',
    title: 'ВУЗы Приморского края',
  },
  {
    link: 'docs',
    title: 'Учредительные документы',
  },
];
