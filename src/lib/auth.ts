import NextAuth from 'next-auth'
import Google from 'next-auth/providers/google'
import { supabase } from '@/lib/supabase'

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Google({
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        }),
    ],
    callbacks: {
        async signIn({ user }) {
            if (!user.email) return false
            // Upsert profile in Supabase
            const { error } = await supabase.from('profiles').upsert(
                {
                    id: user.id,
                    full_name: user.name,
                    avatar_url: user.image,
                    role: 'member',
                },
                { onConflict: 'id', ignoreDuplicates: true }
            )
            if (error) console.error('Profile upsert error:', error)
            return true
        },
        async session({ session, token }) {
            if (session.user && token.sub) {
                session.user.id = token.sub
                // Fetch role from Supabase
                const { data } = await supabase
                    .from('profiles')
                    .select('role')
                    .eq('id', token.sub)
                    .single()
                    ; (session.user as { id: string; role?: string }).role = data?.role ?? 'member'
            }
            return session
        },
        async jwt({ token, user }) {
            if (user) token.sub = user.id
            return token
        },
    },
    pages: {
        signIn: '/login',
    },
    trustHost: true,
})
