import { supabase } from '@/lib/supabase'
import { auth } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, MessageSquare, Clock } from 'lucide-react'
import { format } from 'date-fns'
import styles from './detail.module.css'
import CommentForm from './CommentForm'

export default async function ForumPostPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const session = await auth()

    const { data: post } = await supabase
        .from('forum_posts')
        .select('*, profiles(full_name, avatar_url)')
        .eq('id', id)
        .single()
    if (!post) notFound()

    const { data: comments } = await supabase
        .from('forum_comments')
        .select('*, profiles(full_name, avatar_url)')
        .eq('post_id', id)
        .order('created_at', { ascending: true })

    return (
        <div>
            <div className="page-header" style={{ textAlign: 'left' }}>
                <div className="container">
                    <Link href="/forum" className={styles.back}><ArrowLeft size={16} /> Back to Forum</Link>
                    <div className={styles.postMeta}>
                        <span className="badge badge-blue">{post.category}</span>
                        <span className={styles.postDate}><Clock size={13} /> {format(new Date(post.created_at), 'MMMM d, yyyy')}</span>
                    </div>
                    <h1 style={{ fontSize: '1.8rem', marginTop: 12 }}>{post.title}</h1>
                    <p className={styles.author}>by {post.profiles?.full_name ?? 'Community Member'}</p>
                </div>
            </div>

            <div className="section container">
                <div className="glass-card" style={{ padding: '32px', marginBottom: '32px' }}>
                    <p className={styles.content}>{post.content}</p>
                </div>

                {/* Comments */}
                <div className={styles.commentsHeader}>
                    <MessageSquare size={18} />
                    <h2>{comments?.length ?? 0} {comments?.length === 1 ? 'Comment' : 'Comments'}</h2>
                </div>

                {comments?.map((c) => (
                    <div key={c.id} className={`glass-card ${styles.comment}`}>
                        <div className={styles.commentAuthor}>
                            <div className={styles.commentAvatar}>
                                {c.profiles?.full_name?.[0]?.toUpperCase() ?? 'U'}
                            </div>
                            <div>
                                <p className={styles.commentName}>{c.profiles?.full_name ?? 'Community Member'}</p>
                                <p className={styles.commentTime}>{format(new Date(c.created_at), 'MMM d, yyyy · h:mm a')}</p>
                            </div>
                        </div>
                        <p className={styles.commentContent}>{c.content}</p>
                    </div>
                ))}

                {session ? (
                    <CommentForm postId={id} userId={(session.user as { id?: string }).id ?? ''} />
                ) : (
                    <div className="alert alert-info">
                        <Link href="/login" style={{ color: '#93c5fd', fontWeight: 600 }}>Sign in</Link> to leave a comment.
                    </div>
                )}
            </div>
        </div>
    )
}
