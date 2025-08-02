import { AppLink } from '@/shared/ui/AppLink/AppLink'
import styles from './AboutBanner.module.css'
import { AppButton } from '@/shared/ui/AppButton/AppButton'

export const AboutBanner = () => {
    return (
        <div className={styles.container}>
            <div className={styles.leftBottom}>
            </div>
            <div className={styles.triangle}>
            </div>
            <div className={styles.rightBottom}>
            </div>
            <div className={styles.leftTop}>
                <div className={styles.contentContainer}>
                    <div className={styles.textContainer}>
                        <h4>СОВЕТ РЕКТОРОВ ВУЗОВ ПРИМОРСКОГО КРАЯ</h4>
                        <p>
                        Государственно-общественный орган управления высшим и послевузовским профессиональным образованием, входит в Российский союз ректоров. В состав Совета ректоров входят руководители государственных вузов региона, расположенных на территории Приморского края.
                        </p>
                    </div>
                    <div className={styles.buttonContainer}>
                        <AppLink
                            href={'about'}
                            className={styles.buttonContentWrapper}
                        >
                            <AppButton
                                className={styles.about}
                                title='Читать далее'
                            >
                                <div>
                                    Читать далее                           
                                </div>
                            </AppButton>
                        </AppLink>
                    </div>
                </div>                
            </div>
            <div className={styles.rightTop}>
            </div>
        </div>
    )
}