'use client'

import { experimental_useAssistant as useAssistant } from 'ai/react'
import { Message } from './message'

export default function Chat({ params: { threadId, assistantId } }) {
  const { status, messages, input, submitMessage, handleInputChange } =
    useAssistant({
      api: '/api/assistant-stream',
      threadId,
      body: { assistantId }
    })

  return (
    <div className="stretch flex w-full flex-col py-24">
      {messages.map((m) => (
        <Message key={m.id} {...m} />
      ))}

      {status === 'in_progress' && (
        <div className="mb-8 h-8 w-full max-w-md animate-pulse rounded-lg bg-gray-300 p-2 dark:bg-gray-600" />
      )}

      <form onSubmit={submitMessage}>
        <input
          disabled={status !== 'awaiting_message'}
          className="fixed bottom-0 left-0 right-0  mb-8 w-[calc(100%-2rem)] rounded border border-gray-300 p-2 shadow-xl"
          value={input}
          placeholder="Ask you question here . . ."
          onChange={handleInputChange}
        />
      </form>
    </div>
  )
}

// import { getMessages } from '@/server/openai/messages'
// import { getThread } from '@/server/openai/thread'
// import { Message } from './message'
// import Image from 'next/image'
// import { addMessage } from '@/server/openai/messages'
//
// export default async function ThreadPage({
//   params: { threadId, assistantId }
// }) {
//   const thread = await getThread(threadId)
//   const messages = await getMessages(thread.id)
//
//   console.log('messages', messages)
//   return (
//     <>
//       {messages.map((msg) => (
//         <Message key={msg.id} {...msg} />
//       ))}
//
//       <form action={addMessage} className="mt-auto flex w-full gap-2">
//         <input type="hidden" name="assistantId" value={assistantId} />
//         <input type="hidden" name="threadId" value={thread.id} />
//
//         <input
//           id="question"
//           name="question"
//           className="block w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm focus:border-blue-500 focus:ring-blue-500 "
//           placeholder="Ask a question"
//           required
//         />
//         <button className=" w-full rounded-lg bg-mySecondary px-4 py-2.5 text-center text-sm font-medium hover:bg-blue-400 focus:outline-none focus:ring-4 focus:ring-blue-300 sm:w-auto ">
//           <Image height={20} width={20} src="/send.svg" alt="send" />
//         </button>
//       </form>
//     </>
//   )
// }
