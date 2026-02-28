'use client'
import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { Send } from 'lucide-react'
import styles from './CommentForm.module.css'

export default function CommentForm({ postId, userId }: { postId: string; userId: string }) {
    const [content, setContent] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!content.trim()) return
        setLoading(true)
        setError('')
        const { error: err } = await supabase.from('forum_comments').insert({ post_id: postId, author_id: userId, content })
        if (err) { setError(err.message) }
        else { setContent(''); window.location.reload() }
        setLoading(false)
    }

    return (
        <div className={`glass-card ${styles.form}`}>
            <h3 className={styles.title}>Leave a Comment</h3>
            {error && <div className="alert alert-error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <textarea
                    className="form-textarea"
                    placeholder="Share your thoughts..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    required
                />
                <button type="submit" className="btn btn-primary" disabled={loading}>
                    <Send size={14} /> {loading ? 'Posting...' : 'Post Comment'}
                </button>
            </form>
        </div>
    )
}
