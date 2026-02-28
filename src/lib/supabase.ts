import { createClient } from '@supabase/supabase-js'

// Use safe placeholder values when env vars are not set, so the app loads without crashing.
// Pages will simply return empty data until real credentials are provided in .env.local
const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_URL !== 'your_supabase_project_url'
    ? process.env.NEXT_PUBLIC_SUPABASE_URL
    : 'https://placeholder.supabase.co'

const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== 'your_supabase_anon_key'
    ? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    : 'placeholder-key'

if (supabaseUrl === 'https://placeholder.supabase.co') {
  console.warn('⚠️  Supabase credentials not configured. Please fill in .env.local')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Profile = {
  id: string
  full_name: string | null
  avatar_url: string | null
  role: 'member' | 'admin'
  created_at: string
}

export type Event = {
  id: string
  title: string
  description: string
  location: string
  start_date: string
  end_date: string
  image_url: string | null
  created_by: string
  created_at: string
}

export type ForumPost = {
  id: string
  title: string
  content: string
  author_id: string
  category: string
  created_at: string
  updated_at: string
  profiles?: { full_name: string | null; avatar_url: string | null }
  comment_count?: number
}

export type ForumComment = {
  id: string
  post_id: string
  content: string
  author_id: string
  created_at: string
  profiles?: { full_name: string | null; avatar_url: string | null }
}
