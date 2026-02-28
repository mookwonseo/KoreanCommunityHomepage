'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'
import { ArrowLeft, FileText, Tag } from 'lucide-react'
import styles from './create.module.css'

const CATEGORIES = ['General', 'Announcements', 'Questions', 'For Sale', 'Jobs', 'Korean Language']

export default function CreatePostForm({ userId }: { userId: string }) {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [form, setForm] = useState({ title: '', content: '', category: 'General' })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        const { error: err } = await supabase.from('forum_posts').insert({
            ...form,
            author_id: userId,
        })
        if (err) { setError(err.message); setLoading(false); return }
        router.push('/forum')
    }

    return (
        <div>
            <div className="page-header">
                <h1>New Discussion</h1>
                <p>Share something with the community</p>
            </div>
            <div className={`section container ${styles.page}`}>
                <Link href="/forum" className={styles.back}><ArrowLeft size={16} /> Back to Forum</Link>
                <div className={`glass-card ${styles.form}`}>
                    {error && <div className="alert alert-error">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label"><Tag size={14} /> Category</label>
                            <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                        <div className="form-group">
                            <label className="form-label"><FileText size={14} /> Title</label>
                            <input className="form-input" placeholder="What's on your mind?" required
                                value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Content</label>
                            <textarea className="form-textarea" placeholder="Write your post here..." required style={{ minHeight: 200 }}
                                value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} />
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                            {loading ? 'Publishing...' : '📝 Publish Post'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
