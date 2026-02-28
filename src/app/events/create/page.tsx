'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'
import { Calendar, MapPin, FileText, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import styles from './create.module.css'

export default function CreateEventPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')
    const [form, setForm] = useState({
        title: '', description: '', location: '', start_date: '', end_date: '',
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')
        const { error: err } = await supabase.from('events').insert(form)
        if (err) { setError(err.message); setLoading(false); return }
        router.push('/events')
    }

    return (
        <div>
            <div className="page-header">
                <h1>Create Event</h1>
                <p>Add a new community event to the calendar</p>
            </div>
            <div className={`section container ${styles.page}`}>
                <Link href="/events" className={styles.back}><ArrowLeft size={16} /> Back to Events</Link>
                <div className={`glass-card ${styles.form}`}>
                    {error && <div className="alert alert-error">{error}</div>}
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label className="form-label"><FileText size={14} /> Event Title</label>
                            <input className="form-input" placeholder="e.g. Korean New Year Celebration (설날)" required
                                value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Description</label>
                            <textarea className="form-textarea" placeholder="Describe the event..." required style={{ minHeight: 150 }}
                                value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                        </div>
                        <div className="form-group">
                            <label className="form-label"><MapPin size={14} /> Location</label>
                            <input className="form-input" placeholder="e.g. Laramie Community Center" required
                                value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} />
                        </div>
                        <div className={styles.dateRow}>
                            <div className="form-group">
                                <label className="form-label"><Calendar size={14} /> Start Date & Time</label>
                                <input type="datetime-local" className="form-input" required
                                    value={form.start_date} onChange={e => setForm({ ...form, start_date: e.target.value })} />
                            </div>
                            <div className="form-group">
                                <label className="form-label"><Calendar size={14} /> End Date & Time</label>
                                <input type="datetime-local" className="form-input"
                                    value={form.end_date} onChange={e => setForm({ ...form, end_date: e.target.value })} />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
                            {loading ? 'Creating...' : '📅 Create Event'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}
