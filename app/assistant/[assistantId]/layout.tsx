import { getAssistant } from '@/server/openai/assistant'
import Link from 'next/link'
import { Library } from 'lucide-react'
import { EmbedCard } from './embed-card'

export default async function AssistantLayout({
  children,
  params: { assistantId }
}) {
  const assistant = await getAssistant(assistantId)

  return (
    <div
      className="relative grid h-screen w-screen items-end bg-transparent"
      data-iframe-height
    >
      <EmbedCard
        cardHeader={
          <Link
            href={`/assistant/${assistantId}`}
            className="flex items-center gap-2"
          >
            <Library />
            <span className="font-semibold">{assistant.name}</span>
          </Link>
        }
      >
        {children}
      </EmbedCard>
    </div>
  )
}
