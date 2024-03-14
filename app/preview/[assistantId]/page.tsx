'use client'
import IframeResizer from 'iframe-resizer-react'

export default function PreviewPage({ params: { assistantId } }) {
  return (
    <div className="grid h-svh w-screen place-items-center bg-blue-50">
      <h1 className="text-xl">your site here</h1>
      <iframe
        // allowTransparency={true}
        className="absolute bottom-0 right-8 h-screen w-full max-w-sm "
        src={`/assistant/${assistantId}`}
      />
      {/* <IframeResizer */}
      {/*   // heightCalculationMethod="taggedElement" */}
      {/*   className="absolute bottom-8 right-8 max-w-sm" */}
      {/*   src={`/assistant/${assistantId}`} */}
      {/* /> */}
    </div>
  )
}
