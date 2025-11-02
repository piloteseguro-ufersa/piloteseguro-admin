'use client'

import { Flex, FlexCol } from '@/components/client/flex'
import { Label } from '@/components/client/ui/label'
import { getContentsByTopic } from '@/services/server/content'
import { getTopicWithContents } from '@/services/server/topic'
import { Content } from '@prisma/client'
import { useCallback, useEffect, useRef, useState } from 'react'

export function ImageContent({
  content,
  onUpdate
}: {
  content: Content
  onUpdate: () => void
}) {
  const [element, setElement] = useState<Content>()
  const imageRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    setElement(content)
  }, [content])

  return (
    <>
      <FlexCol className="items-center justify-center gap-4">
        <img ref={imageRef} src={content.url || ''} className="h-full" alt="" />
        <Label>{content.title}</Label>
      </FlexCol>
    </>
  )
}

export function TextContent({
  content,
  onUpdate
}: {
  content: Content
  onUpdate: () => void
}) {
  const [element, setElement] = useState<Content>()

  useEffect(() => {
    setElement(content)
  }, [content])

  return (
    <FlexCol className="gap-2">
      <Label className="text-lg">{content.title}</Label>
      <div dangerouslySetInnerHTML={{ __html: content.content || '' }}></div>
    </FlexCol>
  )
}

export function VideoContent({
  content,
  onUpdate
}: {
  content: Content
  onUpdate: () => void
}) {
  const [element, setElement] = useState<Content>()

  useEffect(() => {
    setElement(content)
  }, [content])

  return (
    <FlexCol className="gap-4">
      <FlexCol className="flex-1 items-center justify-center gap-2">
        <iframe
          width="420"
          height="315"
          src={content.url?.replace('watch?v=', 'embed/') || ''}
        ></iframe>
        <Label>{content.title}</Label>
      </FlexCol>
    </FlexCol>
  )
}

export default function TopicPreview({ id }: { id: string | undefined }) {
  const [topic, setTopic] =
    useState<Awaited<ReturnType<typeof getTopicWithContents>>>()
  const [contents, setContents] = useState<Content[]>([])

  const [, updateState] = useState()
  const forceUpdate = useCallback(() => updateState(undefined), [])

  async function getData(id: string | undefined) {
    const t = await getTopicWithContents(id)
    setTopic(t)

    setContents((await getContentsByTopic(id || '')) as Content[])
  }

  useEffect(() => {
    getData(id)
  }, [id])

  if (!topic) return <Flex>Carregando...</Flex>

  return (
    <FlexCol className="flex-1 gap-8">
      <Label className="text-lg text-slate-400">{topic.title}</Label>
      {contents.map((content) => (
        <Flex key={content.id}>
          <FlexCol className="w-full justify-between pr-2 md:w-10/12 lg:w-8/12">
            {content.mediaType === 'TEXT' && (
              <TextContent content={content} onUpdate={() => getData(id)} />
            )}
            {content.mediaType === 'IMAGE' && (
              <ImageContent content={content} onUpdate={() => getData(id)} />
            )}
            {content.mediaType === 'VIDEO' && (
              <VideoContent content={content} onUpdate={() => getData(id)} />
            )}
          </FlexCol>
        </Flex>
      ))}
    </FlexCol>
  )
}
