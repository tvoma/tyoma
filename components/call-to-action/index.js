import Link from 'next/link'
import styles from './styles.module.css'

export default function CallToAction({ subTitle, title, href }) {
    return (
        <div className={ styles.actions }>
            <Link href={ href } className={ styles.callToAction }>
                <span>{ subTitle }</span>
                <b>{ title }</b>
            </Link>
        </div>
    )
}
