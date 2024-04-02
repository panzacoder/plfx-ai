import { Message as AIReactMessage } from 'ai/react'
import React from 'react'
import { tv } from 'tailwind-variants'
import { Markdown } from './markdown'

const chatVariants = tv({
  variants: {
    role: {
      assistant: `prose-dark self-start bg-gray-900 text-gray-100`,
      user: `prose self-end border-2 bg-gray-100 text-gray-900`,
      system: `prose-dark self-start bg-gray-900 text-gray-100`,
      function: `prose-dark self-start bg-gray-900 text-gray-100`,
      tool: `prose-dark self-start bg-gray-900 text-gray-100`,
      data: `prose-dark self-start bg-gray-900 text-gray-100`
    }
  }
})

export const Message = ({
  content,
  role,
  data,
  annotations,
  ...rest
}: AIReactMessage) => {
  if (rest) {
    console.log('rest', rest)
  }
  if (annotations) {
    console.log('annotations', JSON.stringify(annotations))
  }

  return (
    <div
      className={chatVariants({
        role,
        className: 'my-2 w-2/3 max-w-sm rounded-lg px-3 py-2 shadow-md'
      })}
    >
      <strong>{`${role}: `}</strong>
      {role !== 'data' ? (
        <Markdown markdown={content} />
      ) : (
        <>
          {/* here you would provide a custom display for your app-specific data:*/}
          {(data as any).description}
          <br />
          <pre className={'bg-gray-200'}>{JSON.stringify(data, null, 2)}</pre>
        </>
      )}
    </div>
  )
}
