import { supabase } from '@/lib/supabase'
import { auth } from '@/lib/auth'
import Link from 'next/link'
import { MessageSquare, Plus, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import styles from './forum.module.css'

const CATEGORIES = ['All', 'General', 'Announcements', 'Questions', 'For Sale', 'Jobs', 'Korean Language']
const BADGE_MAP: Record<string, string> = {
    General: 'badge-blue', Announcements: 'badge-red', Questions: 'badge-gold',
    'For Sale': 'badge-green', Jobs: 'badge-purple', 'Korean Language': 'badge-blue',
}

async function getPosts(category?: string) {
    let query = supabase
        .from('forum_posts')
        .select('*, profiles(full_name, avatar_url)')
        .order('created_at', { ascending: false })
    if (category && category !== 'All') query = query.eq('category', category)
    const { data } = await query.limit(30)
    return data ?? []
}

export default async function ForumPage({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>
}) {
    const { category } = await searchParams
    const session = await auth()
    const posts = await getPosts(category)

    return (
        <div>
            <div className="page-header">
                <h1>Community Forum</h1>
                <p>Share, ask questions, and connect with Wyoming Koreans</p>
            </div>

            <div className={`section container`}>
                {/* Category filter */}
                <div className={styles.categories}>
                    {CATEGORIES.map((cat) => (
                        <Link
                            key={cat}
                            href={cat === 'All' ? '/forum' : `/forum?category=${encodeURIComponent(cat)}`}
                            className={`${styles.catBtn} ${(category === cat || (!category && cat === 'All')) ? styles.catActive : ''}`}
                        >
                            {cat}
                        </Link>
                    ))}
                    {session && (
                        <Link href="/forum/create" className="btn btn-primary btn-sm" style={{ marginLeft: 'auto' }}>
                            <Plus size={14} /> New Post
                        </Link>
                    )}
                </div>

                {/* Post list */}
                {posts.length === 0 ? (
                    <div className="empty-state">
                        <MessageSquare size={48} />
                        <h3>No posts yet</h3>
                        <p>{session ? 'Be the first to post something!' : <><Link href="/login" style={{ color: '#3b82f6' }}>Sign in</Link> to start a conversation!</>}</p>
                    </div>
                ) : (
                    <div className={styles.postList}>
                        {posts.map((post) => (
                            <Link key={post.id} href={`/forum/${post.id}`} className={`glass-card ${styles.postRow}`}>
                                <div className={styles.postMain}>
                                    <div className={styles.postTop}>
                                        <span className={`badge ${BADGE_MAP[post.category] ?? 'badge-blue'}`}>{post.category}</span>
                                        <span className={styles.postTime}>{format(new Date(post.created_at), 'MMM d, yyyy')}</span>
                                    </div>
                                    <h3 className={styles.postTitle}>{post.title}</h3>
                                    <p className={styles.postExcerpt}>{post.content?.substring(0, 120)}...</p>
                                    <div className={styles.postAuthor}>
                                        <MessageSquare size={12} />
                                        <span>{post.profiles?.full_name ?? 'Community Member'}</span>
                                    </div>
                                </div>
                                <ChevronRight size={18} className={styles.arrow} />
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
