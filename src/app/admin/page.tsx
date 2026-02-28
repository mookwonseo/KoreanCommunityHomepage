import { auth } from '@/lib/auth'
import { supabase } from '@/lib/supabase'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { format } from 'date-fns'
import { Users, Calendar, MessageSquare, Plus, Trash2 } from 'lucide-react'
import styles from './admin.module.css'

type SessionUser = { id?: string; name?: string | null; email?: string | null; image?: string | null; role?: string }

async function getStats() {
    const [profilesRes, eventsRes, postsRes] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('events').select('*', { count: 'exact', head: true }),
        supabase.from('forum_posts').select('*', { count: 'exact', head: true }),
    ])
    return {
        members: profilesRes.count ?? 0,
        events: eventsRes.count ?? 0,
        posts: postsRes.count ?? 0,
    }
}

async function getRecentEvents() {
    const { data } = await supabase.from('events').select('*').order('created_at', { ascending: false }).limit(10)
    return data ?? []
}

async function getRecentPosts() {
    const { data } = await supabase.from('forum_posts').select('*, profiles(full_name)').order('created_at', { ascending: false }).limit(10)
    return data ?? []
}

export default async function AdminPage() {
    const session = await auth()
    const user = session?.user as SessionUser | undefined
    if (user?.role !== 'admin') redirect('/')

    const [stats, events, posts] = await Promise.all([getStats(), getRecentEvents(), getRecentPosts()])

    return (
        <div>
            <div className="page-header">
                <h1>⭐ Admin Dashboard</h1>
                <p>Manage community events, posts, and members</p>
            </div>

            <div className="section container">
                {/* Stats */}
                <div className={styles.statsGrid}>
                    <div className={`glass-card ${styles.statCard}`}>
                        <Users size={28} className={styles.statIcon} />
                        <p className={styles.statNum}>{stats.members}</p>
                        <p className={styles.statLabel}>Total Members</p>
                    </div>
                    <div className={`glass-card ${styles.statCard}`}>
                        <Calendar size={28} className={styles.statIcon} />
                        <p className={styles.statNum}>{stats.events}</p>
                        <p className={styles.statLabel}>Total Events</p>
                    </div>
                    <div className={`glass-card ${styles.statCard}`}>
                        <MessageSquare size={28} className={styles.statIcon} />
                        <p className={styles.statNum}>{stats.posts}</p>
                        <p className={styles.statLabel}>Forum Posts</p>
                    </div>
                </div>

                {/* Events Management */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}><Calendar size={20} /> Events</h2>
                        <Link href="/events/create" className="btn btn-primary btn-sm">
                            <Plus size={14} /> New Event
                        </Link>
                    </div>
                    <div className="glass-card">
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Date</th>
                                    <th>Location</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {events.map((e) => (
                                    <tr key={e.id}>
                                        <td><Link href={`/events/${e.id}`} className={styles.tableLink}>{e.title}</Link></td>
                                        <td>{format(new Date(e.start_date), 'MMM d, yyyy')}</td>
                                        <td>{e.location}</td>
                                        <td>
                                            <form action={async () => {
                                                'use server'
                                                await supabase.from('events').delete().eq('id', e.id)
                                            }}>
                                                <button type="submit" className="btn btn-danger btn-sm" title="Delete">
                                                    <Trash2 size={13} />
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {events.length === 0 && <p className={styles.empty}>No events yet.</p>}
                    </div>
                </div>

                {/* Posts Management */}
                <div className={styles.section}>
                    <div className={styles.sectionHeader}>
                        <h2 className={styles.sectionTitle}><MessageSquare size={20} /> Forum Posts</h2>
                    </div>
                    <div className="glass-card">
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Title</th>
                                    <th>Author</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {posts.map((p) => (
                                    <tr key={p.id}>
                                        <td><Link href={`/forum/${p.id}`} className={styles.tableLink}>{p.title}</Link></td>
                                        <td>{p.profiles?.full_name ?? '—'}</td>
                                        <td><span className="badge badge-blue">{p.category}</span></td>
                                        <td>{format(new Date(p.created_at), 'MMM d, yyyy')}</td>
                                        <td>
                                            <form action={async () => {
                                                'use server'
                                                await supabase.from('forum_posts').delete().eq('id', p.id)
                                            }}>
                                                <button type="submit" className="btn btn-danger btn-sm" title="Delete">
                                                    <Trash2 size={13} />
                                                </button>
                                            </form>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {posts.length === 0 && <p className={styles.empty}>No posts yet.</p>}
                    </div>
                </div>
            </div>
        </div>
    )
}
