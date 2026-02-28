import Link from 'next/link'
import styles from './Footer.module.css'

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <div className={styles.brand}>
                    <span className={styles.flag}>🇰🇷</span>
                    <div>
                        <p className={styles.name}>Wyoming Korean Community</p>
                        <p className={styles.sub}>와이오밍 한인 커뮤니티</p>
                    </div>
                </div>

                <div className={styles.links}>
                    <div className={styles.col}>
                        <h4>Navigate</h4>
                        <Link href="/">Home</Link>
                        <Link href="/events">Events</Link>
                        <Link href="/forum">Forum</Link>
                    </div>
                    <div className={styles.col}>
                        <h4>Account</h4>
                        <Link href="/login">Sign In</Link>
                        <Link href="/profile">Profile</Link>
                    </div>
                    <div className={styles.col}>
                        <h4>Wyoming</h4>
                        <a href="https://www.wyoming.gov" target="_blank" rel="noopener">WY State</a>
                        <a href="https://visitlaramie.org" target="_blank" rel="noopener">Laramie</a>
                    </div>
                </div>
            </div>

            <div className={styles.bottom}>
                <p>© {new Date().getFullYear()} Wyoming Korean Community. All rights reserved.</p>
                <p className={styles.korean}>함께하는 와이오밍 한인 커뮤니티</p>
            </div>
        </footer>
    )
}
