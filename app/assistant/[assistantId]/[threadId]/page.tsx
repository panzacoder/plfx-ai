import { getMessages } from '@/server/openai/messages'
import { getThread } from '@/server/openai/thread'
import { Message } from './message'
import { addMessage } from '@/server/openai/messages'
import { Button } from '@/components/ui/button'
import { Send } from 'lucide-react'
import { Input } from '@/components/ui/input'

export default async function ThreadPage({
  params: { threadId, assistantId }
}) {
  const thread = await getThread(threadId)
  const messages = await getMessages(thread.id)

  console.log('messages', messages)

  return (
    <>
      {messages.map((msg) => (
        <Message key={msg.id} {...msg} />
      ))}

      <form action={addMessage} className="mt-auto flex w-full gap-2 p-1">
        <input type="hidden" name="assistantId" value={assistantId} />
        <input type="hidden" name="threadId" value={thread.id} />

        <Input
          id="question"
          name="question"
          placeholder="Ask a question"
          required
        />
        <Button>
          <Send size="sm" />
        </Button>
      </form>
    </>
  )
}
