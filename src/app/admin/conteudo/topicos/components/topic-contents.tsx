'use client'

import { Flex, FlexCol } from '@/components/client/flex'
import { Field, FieldGroup } from '@/components/client/forms/create-form'
import { FormActions } from '@/components/client/forms/form-actions'
import { ImageField } from '@/components/client/forms/imagem-upload'
import { SaveButton } from '@/components/client/forms/save-button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger
} from '@/components/client/ui/accordion'
import { Button } from '@/components/client/ui/button'
import { Label } from '@/components/client/ui/label'
import { toast } from '@/components/client/ui/use-toast'
import IconDelete from '@/components/icons/delete'
import IconDown from '@/components/icons/down'
import IconBxImage from '@/components/icons/image'
import IconBodyText from '@/components/icons/text'
import IconUp from '@/components/icons/up'
import IconYoutube from '@/components/icons/youtube'
import {
  addContent,
  deleteContent,
  getContentsByTopic,
  moveDown,
  moveUp,
  updateContent
} from '@/services/server/content'
import { getTopicWithContents } from '@/services/server/topic'
import { sendImageToS3 } from '@/services/server/upload'
import { zodResolver } from '@hookform/resolvers/zod'
import { Content } from '@prisma/client'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'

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

  const validation = z.object({
    title: z.string({ required_error: 'Campo obrigatório.' }),
    content: z.string().optional(),
    order: z.number()
  })

  const group = [
    [
      {
        label: 'Título',
        type: 'string',
        field: 'title'
      }
    ],
    [
      {
        label: 'Ordem',
        type: 'number',
        field: 'order'
      }
    ]
  ] as Field[][]

  useEffect(() => {
    setElement(content)
  }, [content])

  const form = useForm<z.infer<typeof validation>>({
    resolver: zodResolver(validation),
    defaultValues: {
      title: content.title || '',
      order: content.order
    }
  })
  async function onSubmit(values: z.infer<typeof validation>) {
    const { id } = content

    toast(await updateContent({ id, url: imageRef.current?.src, ...values }))
  }

  return (
    <FlexCol>
      <FieldGroup
        id={content.id}
        group={group}
        control={form.control}
        form={form}
      />
      <Flex className="items-center justify-center gap-4">
        <ImageField
          handleUpload={async (image) => {
            const url = await sendImageToS3(
              `content/${content.id}/images`,
              image
            )

            toast(
              await updateContent({
                id: content.id,
                title: form.getValues()['title'],
                url: url
              })
            )
            onUpdate()
          }}
        />
        <div className="h-32">
          <img
            ref={imageRef}
            src={content.url || ''}
            width={'150'}
            height={80}
            className="h-full"
            alt=""
          />
        </div>
      </Flex>
      <FormActions>
        <Button
          className="gap-1"
          variant={'destructive'}
          onClick={async (evt) => {
            evt.preventDefault()
            await deleteContent(content.id)
            onUpdate()
          }}
        >
          <IconDelete /> Excluir
        </Button>
        <SaveButton
          onClick={(evt) => {
            evt.preventDefault()
            onSubmit(form.getValues())
            onUpdate()
          }}
        />
      </FormActions>
    </FlexCol>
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

  const validation = z.object({
    title: z.string({ required_error: 'Campo obrigatório.' }),
    content: z.string().optional(),
    order: z.number()
  })

  const group = [
    [
      {
        label: 'Título',
        type: 'string',
        field: 'title'
      }
    ],
    [
      {
        label: 'Conteúdo',
        type: 'text',
        field: 'content'
      }
    ],
    [
      {
        label: 'Ordem',
        type: 'number',
        field: 'order'
      }
    ]
  ] as Field[][]

  useEffect(() => {
    setElement(content)
  }, [content])

  const form = useForm<z.infer<typeof validation>>({
    resolver: zodResolver(validation),
    defaultValues: {
      title: content.title || '',
      content: content.content || '',
      order: content.order
    }
  })

  async function onSubmit(values: z.infer<typeof validation>) {
    const { id } = content

    toast(await updateContent({ id, ...values }))
  }

  return (
    <>
      <FieldGroup
        id={content.id}
        group={group}
        form={form}
        control={form.control}
      />

      <FormActions>
        <Button
          className="gap-1"
          variant={'destructive'}
          onClick={async (evt) => {
            evt.preventDefault()
            await deleteContent(content.id)
            onUpdate()
          }}
        >
          <IconDelete /> Excluir
        </Button>
        <SaveButton
          onClick={(evt) => {
            evt.preventDefault()
            onSubmit(form.getValues())
            onUpdate()
          }}
        />
      </FormActions>
    </>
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

  const validation = z.object({
    title: z.string({ required_error: 'Campo obrigatório.' }),
    url: z.string().optional(),
    order: z.number()
  })

  const group = [
    [
      {
        label: 'Legenda',
        type: 'string',
        field: 'title'
      }
    ],
    [
      {
        label: 'URL',
        type: 'string',
        field: 'url'
      }
    ],
    [
      {
        label: 'Ordem',
        type: 'number',
        field: 'order'
      }
    ]
  ] as Field[][]

  useEffect(() => {
    setElement(content)
  }, [content])

  const form = useForm<z.infer<typeof validation>>({
    resolver: zodResolver(validation),
    defaultValues: {
      title: content.title || '',
      url: content.url || '',
      order: content.order
    }
  })

  async function onSubmit(values: z.infer<typeof validation>) {
    const { id } = content

    toast(await updateContent({ id, ...values }))

    // router.back()
    // router.refresh()
  }

  return (
    <FlexCol className="gap-4">
      <FieldGroup
        id={content.id}
        group={group}
        form={form}
        control={form.control}
      />

      <Flex className="flex-1 justify-center">
        <iframe
          width="420"
          height="315"
          src={content.url?.replace('watch?v=', 'embed/') || ''}
        ></iframe>
      </Flex>

      <FormActions>
        <Button
          className="gap-1"
          variant={'destructive'}
          onClick={async (evt) => {
            evt.preventDefault()
            await deleteContent(content.id)
            onUpdate()
          }}
        >
          <IconDelete /> Excluir
        </Button>
        <SaveButton
          onClick={(evt) => {
            evt.preventDefault()
            onSubmit(form.getValues())
            onUpdate()
          }}
        />
      </FormActions>
    </FlexCol>
  )
}

export default function TopicContents({ id }: { id: string | undefined }) {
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
    <FlexCol className="flex-1 gap-2">
      <Label className="text-md">{topic.title}</Label>
      <Accordion type="single" collapsible className="w-full rounded-md border">
        {contents.map((content, idx) => (
          <AccordionItem key={content.id} value={content.id}>
            <Flex>
              <FlexCol className="flex-1 justify-between p-2">
                <Button
                  variant={'tertiary'}
                  size={'xs'}
                  className="h-4"
                  onClick={async (evt) => {
                    evt.preventDefault()

                    await moveUp(content.id, idx)
                    await getData(id)
                  }}
                >
                  <IconUp className="w-3 p-0" />
                </Button>
                <Button
                  variant={'tertiary'}
                  size={'xs'}
                  className="h-4"
                  onClick={async (evt) => {
                    evt.preventDefault()

                    await moveDown(content.id, idx)
                    await getData(id)
                  }}
                >
                  <IconDown className="w-3" />
                </Button>
              </FlexCol>
              <FlexCol className="w-full justify-between pr-2">
                <AccordionTrigger>
                  {content.mediaType === 'TEXT'
                    ? `Texto: ${content.title}`
                    : content.mediaType === 'IMAGE'
                      ? `Imagem: ${content.title}`
                      : content.mediaType === 'VIDEO'
                        ? `Vídeo: ${content.title}`
                        : ''}
                </AccordionTrigger>
                <AccordionContent>
                  {content.mediaType === 'TEXT' && (
                    <TextContent
                      content={content}
                      onUpdate={() => getData(id)}
                    />
                  )}
                  {content.mediaType === 'IMAGE' && (
                    <ImageContent
                      content={content}
                      onUpdate={() => getData(id)}
                    />
                  )}
                  {content.mediaType === 'VIDEO' && (
                    <VideoContent
                      content={content}
                      onUpdate={() => getData(id)}
                    />
                  )}
                </AccordionContent>
              </FlexCol>
            </Flex>
          </AccordionItem>
        ))}
      </Accordion>
      <Flex className="items-center gap-4">
        <Label>Adicionar: </Label>
        <Button
          className="gap-1"
          onClick={async (evt) => {
            evt.preventDefault()

            addContent({
              topicId: id || '',
              mediaType: 'TEXT',
              order: topic._count.contents + 1
            })
            await getData(id)
          }}
        >
          <IconBodyText className="text-md" />
          Texto
        </Button>
        <Button
          className="gap-1"
          onClick={async (evt) => {
            evt.preventDefault()

            addContent({
              topicId: id || '',
              mediaType: 'IMAGE',
              order: topic._count.contents + 1
            })

            await getData(id)
          }}
        >
          <IconBxImage className="text-2xl" />
          Imagem
        </Button>
        <Button
          className="gap-1"
          onClick={async (evt) => {
            evt.preventDefault()

            addContent({
              topicId: id || '',
              mediaType: 'VIDEO',
              order: topic._count.contents + 1
            })

            await getData(id)
          }}
        >
          <IconYoutube className="text-2xl" />
          Vídeo
        </Button>
      </Flex>
    </FlexCol>
  )
}
