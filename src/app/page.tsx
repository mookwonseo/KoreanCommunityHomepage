import Link from 'next/link'
import { Calendar, MessageSquare, Users, MapPin, ArrowRight, Star } from 'lucide-react'
import { supabase } from '@/lib/supabase'
import { format } from 'date-fns'
import styles from './page.module.css'

async function getFeaturedEvents() {
  const { data } = await supabase
    .from('events')
    .select('*')
    .gte('start_date', new Date().toISOString())
    .order('start_date', { ascending: true })
    .limit(3)
  return data ?? []
}

async function getLatestPosts() {
  const { data } = await supabase
    .from('forum_posts')
    .select('*, profiles(full_name, avatar_url)')
    .order('created_at', { ascending: false })
    .limit(3)
  return data ?? []
}

export default async function HomePage() {
  const [events, posts] = await Promise.all([getFeaturedEvents(), getLatestPosts()])

  return (
    <div>
      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>
            <span>🇰🇷</span> Serving the Korean Community in Wyoming
          </div>
          <h1 className={styles.heroTitle}>
            Welcome to the<br />
            <span className="gradient-text">Wyoming Korean</span><br />
            Community
          </h1>
          <p className={styles.heroSubtitle}>
            와이오밍 한인 커뮤니티에 오신 것을 환영합니다<br />
            Connect, celebrate, and grow together in the great state of Wyoming.
          </p>
          <div className={styles.heroCtas}>
            <Link href="/events" className="btn btn-primary">
              <Calendar size={18} /> Explore Events
            </Link>
            <Link href="/forum" className="btn btn-outline">
              <MessageSquare size={18} /> Join Forum
            </Link>
          </div>
        </div>

        {/* Floating stat cards */}
        <div className={styles.heroStats}>
          <div className={styles.statCard}>
            <p className={styles.statNumber}>150+</p>
            <p className={styles.statLabel}>Members</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statNumber}>30+</p>
            <p className={styles.statLabel}>Events Held</p>
          </div>
          <div className={styles.statCard}>
            <p className={styles.statNumber}>10+</p>
            <p className={styles.statLabel}>Years Together</p>
          </div>
        </div>
      </section>

      {/* ── Upcoming Events ── */}
      <section className={`section ${styles.eventsSection}`}>
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className="section-title">Upcoming Events</h2>
              <p className="section-subtitle">Join us for food, culture, and connection.</p>
            </div>
            <Link href="/events" className="btn btn-outline btn-sm">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {events.length === 0 ? (
            <div className="empty-state">
              <Calendar size={48} />
              <h3>No upcoming events</h3>
              <p>Check back soon for community gatherings!</p>
            </div>
          ) : (
            <div className="grid-3">
              {events.map((event) => (
                <Link key={event.id} href={`/events/${event.id}`} className="glass-card">
                  <div className={styles.eventCard}>
                    <div className={styles.eventDate}>
                      <span className={styles.eventMonth}>
                        {format(new Date(event.start_date), 'MMM')}
                      </span>
                      <span className={styles.eventDay}>
                        {format(new Date(event.start_date), 'd')}
                      </span>
                    </div>
                    <div className={styles.eventInfo}>
                      <h3 className={styles.eventTitle}>{event.title}</h3>
                      <p className={styles.eventDesc}>
                        {event.description?.substring(0, 80)}...
                      </p>
                      <div className={styles.eventMeta}>
                        <MapPin size={13} />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Community Banner ── */}
      <section className={styles.banner}>
        <div className={styles.bannerBg} />
        <div className={styles.bannerContent}>
          <h2>함께라면 더 강합니다</h2>
          <p>Together we are stronger — join our growing Korean community in Wyoming.</p>
          <Link href="/login" className="btn btn-primary">
            <Users size={18} /> Become a Member
          </Link>
        </div>
      </section>

      {/* ── Latest Forum Posts ── */}
      <section className="section">
        <div className="container">
          <div className={styles.sectionHeader}>
            <div>
              <h2 className="section-title">Community Forum</h2>
              <p className="section-subtitle">Conversations happening right now.</p>
            </div>
            <Link href="/forum" className="btn btn-outline btn-sm">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          {posts.length === 0 ? (
            <div className="empty-state">
              <MessageSquare size={48} />
              <h3>No posts yet</h3>
              <p>Be the first to start a conversation!</p>
            </div>
          ) : (
            <div className="grid-2">
              {posts.map((post) => (
                <Link key={post.id} href={`/forum/${post.id}`} className="glass-card">
                  <div className={styles.forumCard}>
                    <div className={styles.forumMeta}>
                      <span className={`badge badge-blue`}>{post.category}</span>
                      <span className={styles.forumTime}>
                        {format(new Date(post.created_at), 'MMM d')}
                      </span>
                    </div>
                    <h3 className={styles.forumTitle}>{post.title}</h3>
                    <p className={styles.forumExcerpt}>
                      {post.content?.substring(0, 100)}...
                    </p>
                    <div className={styles.forumAuthor}>
                      <MessageSquare size={13} />
                      <span>{post.profiles?.full_name ?? 'Community Member'}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── About Wyoming Section ── */}
      <section className={styles.aboutSection}>
        <div className="container">
          <div className={styles.aboutGrid}>
            <div>
              <h2 className="section-title">About Our Community</h2>
              <p className={styles.aboutText}>
                The Wyoming Korean Community is a gathering place for Korean Americans and Korean culture enthusiasts across the Cowboy State. Whether you are in Cheyenne, Laramie, Casper, or beyond — we welcome you.
              </p>
              <p className={styles.aboutText}>
                우리 커뮤니티는 와이오밍 전역의 한인 여러분을 위한 공간입니다. 문화 행사, 친목 모임, 한국어 교류 등 다양한 활동을 통해 함께 성장해 나갑니다.
              </p>
              <Link href="/events" className="btn btn-primary" style={{ marginTop: '24px', display: 'inline-flex' }}>
                <Star size={16} /> Get Involved
              </Link>
            </div>
            <div className={styles.aboutFeatures}>
              {[
                { icon: '🎎', title: 'Korean Culture', desc: 'Celebrate holidays, food, and traditions together.' },
                { icon: '🤝', title: 'Networking', desc: 'Connect with Korean professionals across Wyoming.' },
                { icon: '🍜', title: 'Food & Dining', desc: 'Potlucks, restaurant meetups, and cooking events.' },
                { icon: '📚', title: 'Language Support', desc: 'Korean-English language exchange and tutoring.' },
              ].map((f) => (
                <div key={f.title} className={`glass-card ${styles.featureCard}`}>
                  <span className={styles.featureIcon}>{f.icon}</span>
                  <div>
                    <h4>{f.title}</h4>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
