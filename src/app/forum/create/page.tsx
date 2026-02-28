import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import CreatePostForm from './CreatePostForm'

export default async function CreateForumPostPage() {
    const session = await auth()
    const userId = (session?.user as { id?: string })?.id
    if (!userId) redirect('/login?callbackUrl=/forum/create')
    return <CreatePostForm userId={userId} />
}
