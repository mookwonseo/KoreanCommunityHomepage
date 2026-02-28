import { supabase } from '@/lib/supabase'
import { auth } from '@/lib/auth'
import Link from 'next/link'
import { Calendar, MapPin, Clock, Plus, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import styles from './events.module.css'

type SessionUser = { id?: string; name?: string | null; email?: string | null; image?: string | null; role?: string }

async function getEvents() {
    const { data } = await supabase
        .from('events')
        .select('*')
        .order('start_date', { ascending: true })
    return data ?? []
}

export default async function EventsPage() {
    const session = await auth()
    const user = session?.user as SessionUser | undefined
    const events = await getEvents()
    const now = new Date()
    const upcoming = events.filter((e) => new Date(e.start_date) >= now)
    const past = events.filter((e) => new Date(e.start_date) < now)

    return (
        <div>
            <div className="page-header">
                <h1>Community Events</h1>
                <p>Gatherings, celebrations, and cultural experiences across Wyoming</p>
            </div>

            <div className={`section container ${styles.page}`}>
                {user?.role === 'admin' && (
                    <div className={styles.adminBar}>
                        <Link href="/events/create" className="btn btn-primary">
                            <Plus size={16} /> Create Event
                        </Link>
                    </div>
                )}

                {/* Upcoming */}
                <div className={styles.groupHeader}>
                    <Calendar size={20} className={styles.groupIcon} />
                    <h2>Upcoming Events</h2>
                    <span className="badge badge-blue">{upcoming.length}</span>
                </div>

                {upcoming.length === 0 ? (
                    <div className="empty-state">
                        <Calendar size={48} />
                        <h3>No upcoming events</h3>
                        <p>Stay tuned — more events coming soon!</p>
                    </div>
                ) : (
                    <div className={styles.eventList}>
                        {upcoming.map((event) => (
                            <Link key={event.id} href={`/events/${event.id}`} className={`glass-card ${styles.eventRow}`}>
                                <div className={styles.dateBadge}>
                                    <span>{format(new Date(event.start_date), 'MMM')}</span>
                                    <strong>{format(new Date(event.start_date), 'd')}</strong>
                                </div>
                                <div className={styles.eventInfo}>
                                    <h3>{event.title}</h3>
                                    <div className={styles.eventMeta}>
                                        <span><MapPin size={13} /> {event.location}</span>
                                        <span><Clock size={13} /> {format(new Date(event.start_date), 'h:mm a')}</span>
                                    </div>
                                    <p className={styles.eventDesc}>{event.description?.substring(0, 120)}...</p>
                                </div>
                                <ChevronRight size={20} className={styles.arrow} />
                            </Link>
                        ))}
                    </div>
                )}

                {/* Past */}
                {past.length > 0 && (
                    <>
                        <div className={styles.groupHeader} style={{ marginTop: 48 }}>
                            <Clock size={20} className={styles.groupIcon} />
                            <h2>Past Events</h2>
                            <span className="badge badge-gold">{past.length}</span>
                        </div>
                        <div className={styles.eventList}>
                            {past.reverse().map((event) => (
                                <Link key={event.id} href={`/events/${event.id}`} className={`glass-card ${styles.eventRow} ${styles.pastEvent}`}>
                                    <div className={styles.dateBadge} style={{ opacity: 0.6 }}>
                                        <span>{format(new Date(event.start_date), 'MMM')}</span>
                                        <strong>{format(new Date(event.start_date), 'd')}</strong>
                                    </div>
                                    <div className={styles.eventInfo}>
                                        <h3>{event.title}</h3>
                                        <div className={styles.eventMeta}>
                                            <span><MapPin size={13} /> {event.location}</span>
                                        </div>
                                    </div>
                                    <ChevronRight size={20} className={styles.arrow} />
                                </Link>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}
