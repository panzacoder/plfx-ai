import { fetchQuery } from 'convex/nextjs'
import { api } from '@/convex/_generated/api'
import { getAuthToken } from './util'
import Image from 'next/image'

export default async function AccountPage() {
  const token = await getAuthToken()
  const user = await fetchQuery(api.users.getMyUser, {}, { token })

  console.log(user)
  return (
    <div className="grid h-screen w-full place-items-center">
      <Image
        src={user?.profileImage}
        alt={user?.firstName}
        width={150}
        height={150}
        className="h-24 w-24 rounded-full"
      />
      {user?.firstName} {user?.lastName}
    </div>
  )
}
