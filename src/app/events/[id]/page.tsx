import { supabase } from '@/lib/supabase'
import { auth } from '@/lib/auth'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, MapPin, Clock, ArrowLeft, Users } from 'lucide-react'
import { format } from 'date-fns'
import styles from './detail.module.css'

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params
    const session = await auth()

    const { data: event } = await supabase.from('events').select('*').eq('id', id).single()
    if (!event) notFound()

    const { count } = await supabase
        .from('event_rsvps')
        .select('*', { count: 'exact', head: true })
        .eq('event_id', id)

    let userRsvped = false
    if (session?.user) {
        const { data } = await supabase
            .from('event_rsvps')
            .select('id')
            .eq('event_id', id)
            .eq('user_id', (session.user as { id?: string }).id ?? '')
            .single()
        userRsvped = !!data
    }

    return (
        <div>
            <div className={styles.header}>
                <div className="container">
                    <Link href="/events" className={styles.back}>
                        <ArrowLeft size={16} /> Back to Events
                    </Link>
                    <h1>{event.title}</h1>
                    <div className={styles.meta}>
                        <span><Calendar size={15} /> {format(new Date(event.start_date), 'EEEE, MMMM d, yyyy')}</span>
                        <span><Clock size={15} /> {format(new Date(event.start_date), 'h:mm a')}</span>
                        <span><MapPin size={15} /> {event.location}</span>
                        <span><Users size={15} /> {count ?? 0} attending</span>
                    </div>
                </div>
            </div>

            <div className="section container">
                <div className={styles.layout}>
                    <div className={styles.body}>
                        <div className="glass-card" style={{ padding: '32px' }}>
                            <h2 className={styles.sectionH2}>About This Event</h2>
                            <p className={styles.description}>{event.description}</p>
                        </div>
                    </div>

                    <div className={styles.sidebar}>
                        <div className="glass-card" style={{ padding: '24px' }}>
                            <h3 className={styles.sidebarTitle}>Event Details</h3>
                            <div className={styles.details}>
                                <div className={styles.detail}>
                                    <Calendar size={16} />
                                    <div>
                                        <p className={styles.detailLabel}>Date</p>
                                        <p>{format(new Date(event.start_date), 'MMMM d, yyyy')}</p>
                                    </div>
                                </div>
                                <div className={styles.detail}>
                                    <Clock size={16} />
                                    <div>
                                        <p className={styles.detailLabel}>Time</p>
                                        <p>{format(new Date(event.start_date), 'h:mm a')}</p>
                                    </div>
                                </div>
                                <div className={styles.detail}>
                                    <MapPin size={16} />
                                    <div>
                                        <p className={styles.detailLabel}>Location</p>
                                        <p>{event.location}</p>
                                    </div>
                                </div>
                                <div className={styles.detail}>
                                    <Users size={16} />
                                    <div>
                                        <p className={styles.detailLabel}>Attending</p>
                                        <p>{count ?? 0} people</p>
                                    </div>
                                </div>
                            </div>

                            {session?.user ? (
                                <form action={async () => {
                                    'use server'
                                    if (userRsvped) {
                                        await supabase.from('event_rsvps').delete()
                                            .eq('event_id', id)
                                            .eq('user_id', (session.user as { id?: string }).id ?? '')
                                    } else {
                                        await supabase.from('event_rsvps').insert({
                                            event_id: id,
                                            user_id: (session.user as { id?: string }).id ?? '',
                                        })
                                    }
                                }}>
                                    <button
                                        type="submit"
                                        className={`btn ${userRsvped ? 'btn-outline' : 'btn-primary'}`}
                                        style={{ width: '100%', justifyContent: 'center', marginTop: '20px' }}
                                    >
                                        {userRsvped ? '✓ Cancel RSVP' : '📅 RSVP to Event'}
                                    </button>
                                </form>
                            ) : (
                                <Link
                                    href="/login"
                                    className="btn btn-primary"
                                    style={{ width: '100%', justifyContent: 'center', marginTop: '20px', display: 'flex' }}
                                >
                                    Sign in to RSVP
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
