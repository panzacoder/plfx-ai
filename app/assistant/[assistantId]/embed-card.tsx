'use client'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from '@/components/ui/collapsible'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { useLocalStorage } from 'usehooks-ts'

export function EmbedCard({ cardHeader, children }) {
  const [expanded, setExpanded] = useLocalStorage('expanded', false, {
    initializeWithValue: false
  })

  return (
    <Collapsible open={expanded} onOpenChange={setExpanded} className="h-full">
      <Card className="items-between flex h-full flex-col">
        <CardHeader className="align-center flex flex-row justify-between rounded-xl bg-secondary px-4 py-0">
          {cardHeader}
          <CollapsibleTrigger asChild>
            <Button variant="ghost" size="sm" className="">
              {expanded ? <ChevronDown /> : <ChevronUp />}
            </Button>
          </CollapsibleTrigger>
        </CardHeader>
        <CollapsibleContent asChild>
          <CardContent>{children}</CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}
