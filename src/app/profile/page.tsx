import { auth } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { format } from 'date-fns'
import { Calendar, MessageSquare, User, Settings } from 'lucide-react'
import styles from './profile.module.css'

type SessionUser = { id?: string; name?: string | null; email?: string | null; image?: string | null; role?: string }

export default async function ProfilePage() {
    const session = await auth()
    const user = session?.user as SessionUser | undefined
    if (!user) return null

    const [{ data: events }, { data: posts }] = await Promise.all([
        supabase.from('event_rsvps').select('events(*)').eq('user_id', user.id ?? ''),
        supabase.from('forum_posts').select('*').eq('author_id', user.id ?? '').order('created_at', { ascending: false }).limit(5),
    ])

    return (
        <div>
            <div className={styles.header}>
                <div className={styles.avatar}>
                    {user.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={user.image} alt={user.name ?? ''} className={`avatar avatar-lg ${styles.avatarImg}`} />
                    ) : (
                        <div className={styles.avatarFallback}>{user.name?.[0]?.toUpperCase() ?? 'U'}</div>
                    )}
                </div>
                <div>
                    <h1 className={styles.name}>{user.name}</h1>
                    <p className={styles.email}>{user.email}</p>
                    <span className={`badge ${user.role === 'admin' ? 'badge-gold' : 'badge-blue'}`}>
                        {user.role === 'admin' ? '⭐ Admin' : 'Member'}
                    </span>
                </div>
            </div>

            <div className="section container">
                <div className={styles.grid}>
                    {/* RSVPd Events */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <h2 className={styles.sectionTitle}><Calendar size={18} /> My Events</h2>
                        {!events?.length ? (
                            <p className={styles.empty}>No RSVPs yet. <Link href="/events" style={{ color: '#3b82f6' }}>Browse events →</Link></p>
                        ) : (
                            <div className={styles.eventList}>
                                {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                {events.map((r: any) => r.events && (
                                    <Link key={r.events.id} href={`/events/${r.events.id}`} className={styles.eventItem}>
                                        <span className={styles.eventDot} />
                                        <div>
                                            <p className={styles.eventTitle}>{r.events.title}</p>
                                            <p className={styles.eventDate}>{format(new Date(r.events.start_date), 'MMM d, yyyy')}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* My Posts */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <h2 className={styles.sectionTitle}><MessageSquare size={18} /> My Forum Posts</h2>
                        {!posts?.length ? (
                            <p className={styles.empty}>No posts yet. <Link href="/forum/create" style={{ color: '#3b82f6' }}>Start a discussion →</Link></p>
                        ) : (
                            <div className={styles.eventList}>
                                {posts.map((p) => (
                                    <Link key={p.id} href={`/forum/${p.id}`} className={styles.eventItem}>
                                        <span className={`badge badge-blue`} style={{ flexShrink: 0 }}>{p.category}</span>
                                        <p className={styles.eventTitle}>{p.title}</p>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Account Info */}
                    <div className="glass-card" style={{ padding: '24px' }}>
                        <h2 className={styles.sectionTitle}><User size={18} /> Account Info</h2>
                        <div className={styles.infoRow}><span>Name</span><span>{user.name}</span></div>
                        <div className={styles.infoRow}><span>Email</span><span>{user.email}</span></div>
                        <div className={styles.infoRow}><span>Role</span><span style={{ textTransform: 'capitalize' }}>{user.role}</span></div>
                        {user.role === 'admin' && (
                            <Link href="/admin" className="btn btn-outline btn-sm" style={{ marginTop: '20px', display: 'inline-flex' }}>
                                <Settings size={14} /> Go to Admin Panel
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}
