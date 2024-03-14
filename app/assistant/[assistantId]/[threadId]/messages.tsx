import { Message, MessageProps } from './message'

export type MessagesProps = {
  messages: MessageProps[]
}
export function Messages({ messages }) {
  return (
    <>
      {messages.map((msg) => (
        <Message key={msg.id} {...msg} />
      ))}
    </>
  )
}
