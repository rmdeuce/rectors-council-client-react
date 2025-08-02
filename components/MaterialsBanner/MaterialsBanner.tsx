'use client'
import { MaterialsCard } from '../MaterialsCard/MaterialsCard';
import styles from './MaterialsBanner.module.css';

export const MaterialsBanner = () => {
    return (
        <div className={styles.container}>
            <div className={styles.wrapper}>
                <MaterialsCard {...data[0]} />
                <MaterialsCard {...data[1]} />
            </div>
        </div>
    )
}

const data = [
    {
        title: 'Информационные материалы',
        urlAll: '/docs?type=info',
        documents: [
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.doc',
                date: '17.07.2023'
            },
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.doc',
                date: '17.07.2023'
            },
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.docx',
                date: '17.07.2023'
            },
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.pdf',
                date: '17.07.2023'
            },
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.pptx',
                date: '17.07.2023'
            },
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.pptx',
                date: '17.07.2023'
            },
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.doc',
                date: '17.07.2023'
            },
            {
                name: 'Решение Совета ректоров вузов',
                url: '/content/docs/123.doc',
                date: '17.07.2023'
            },
        ]
    },
    {
        title: 'Информация РСР',
        urlAll: '/docs?type=rsr',
        documents: [
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
            {
                name: 'Информационный бюллетень РСР Июнь 2014',
                url: '/content/docs/123.pdf',
                date: '08.07.2014'
            },
        ]
    }
]