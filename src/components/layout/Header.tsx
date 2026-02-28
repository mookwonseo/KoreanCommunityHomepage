import { auth } from '@/lib/auth'
import { signOut } from '@/lib/auth'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, ChevronDown } from 'lucide-react'
import styles from './Header.module.css'

type SessionUser = { id?: string; name?: string | null; email?: string | null; image?: string | null; role?: string }

// Server component — session fetched server-side
export default async function Header() {
    const session = await auth()
    const user = session?.user as SessionUser | undefined

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                {/* Logo */}
                <Link href="/" className={styles.logo}>
                    <span className={styles.logoIcon}>🇰🇷</span>
                    <div>
                        <span className={styles.logoMain}>Wyoming Korean</span>
                        <span className={styles.logoSub}>Community · 커뮤니티</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className={styles.nav}>
                    <Link href="/" className={styles.navLink}>Home</Link>
                    <Link href="/events" className={styles.navLink}>Events</Link>
                    <Link href="/forum" className={styles.navLink}>Forum</Link>
                    {user?.role === 'admin' && (
                        <Link href="/admin" className={styles.navLink + ' ' + styles.adminLink}>Admin</Link>
                    )}
                </nav>

                {/* Auth Section */}
                <div className={styles.authSection}>
                    {user ? (
                        <div className={styles.userMenu}>
                            <Link href="/profile" className={styles.userBtn}>
                                {user.image ? (
                                    <Image
                                        src={user.image}
                                        alt={user.name ?? 'User'}
                                        width={34}
                                        height={34}
                                        className="avatar avatar-sm"
                                    />
                                ) : (
                                    <div className={styles.avatarFallback}>
                                        {user.name?.[0]?.toUpperCase() ?? 'U'}
                                    </div>
                                )}
                                <span className={styles.userName}>{user.name?.split(' ')[0]}</span>
                                <ChevronDown size={14} />
                            </Link>
                            <div className={styles.dropdown}>
                                <Link href="/profile" className={styles.dropdownItem}>Profile</Link>
                                {user?.role === 'admin' && (
                                    <Link href="/admin" className={styles.dropdownItem}>Admin</Link>
                                )}
                                <form action={async () => { 'use server'; await signOut({ redirectTo: '/' }) }}>
                                    <button type="submit" className={styles.dropdownItem + ' ' + styles.signOutBtn}>
                                        Sign Out
                                    </button>
                                </form>
                            </div>
                        </div>
                    ) : (
                        <Link href="/login" className="btn btn-primary btn-sm">
                            Sign In
                        </Link>
                    )}
                </div>

                {/* Mobile toggle is purely CSS driven */}
                <input type="checkbox" id="menu-toggle" className={styles.menuToggle} />
                <label htmlFor="menu-toggle" className={styles.hamburger}>
                    <Menu size={22} />
                </label>

                {/* Mobile Nav */}
                <nav className={styles.mobileNav}>
                    <label htmlFor="menu-toggle" className={styles.closeBtn}><X size={22} /></label>
                    <Link href="/" className={styles.mobileNavLink}>Home</Link>
                    <Link href="/events" className={styles.mobileNavLink}>Events</Link>
                    <Link href="/forum" className={styles.mobileNavLink}>Forum</Link>
                    {user?.role === 'admin' && (
                        <Link href="/admin" className={styles.mobileNavLink}>Admin</Link>
                    )}
                    {user ? (
                        <>
                            <Link href="/profile" className={styles.mobileNavLink}>Profile</Link>
                            <form action={async () => { 'use server'; await signOut({ redirectTo: '/' }) }}>
                                <button type="submit" className={styles.mobileNavLink + ' ' + styles.signOutBtn}>
                                    Sign Out
                                </button>
                            </form>
                        </>
                    ) : (
                        <Link href="/login" className={styles.mobileNavLink}>Sign In</Link>
                    )}
                </nav>
            </div>
        </header>
    )
}
