import { getAssistant } from '@/server/openai/assistant'

export default async function AssistantLayout({
  children,
  params: { assistantId }
}) {
  const assistant = await getAssistant(assistantId)

  return (
    <div className="flex h-screen w-screen flex-col gap-4 rounded-xl  bg-gray-50 shadow-inner md:p-4">
      <div className={`flex justify-between rounded-xl bg-secondary p-4`}>
        <span className="font-semibold">{assistant.name}</span>
      </div>

      {children}
    </div>
  )
}
