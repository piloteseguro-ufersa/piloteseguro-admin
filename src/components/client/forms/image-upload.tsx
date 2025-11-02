'use client'

import Image from 'next/image'
import { useState } from 'react'
import ReactImageUploading from 'react-images-uploading'

type Image = {
  name: string
  size: number
  type: string
  lastModified: number
  lastModifiedData: any
  data: string
}

export function ImageField({
  handleUpload,
  multiple = false
}: {
  handleUpload: (file: string) => void
  multiple?: boolean
}) {
  const [images, setImages] = useState<any[]>([])

  const maxNumber = 10

  const onChange = async (imageList: any[], addUpdateIndex: any) => {
    setImages(imageList)

    imageList.map(async (item) => {
      const file = {
        lastMod: item.file.lastModified,
        lastModDate: item.file.lastModifiedDate,
        name: item.file.name,
        size: item.file.size,
        type: item.file.type,
        data: item.data_url
      }

      await handleUpload(JSON.stringify(file))
    })

    setImages([])
  }

  function handleSubmit(onImageUpload: any) {
    onImageUpload()
  }

  return (
    <>
      <ReactImageUploading
        multiple={multiple}
        value={images}
        onChange={onChange}
        maxNumber={maxNumber}
        dataURLKey="data_url"
      >
        {({
          imageList,
          onImageUpload,
          onImageRemoveAll,
          onImageUpdate,
          onImageRemove,
          isDragging,
          dragProps
        }) => (
          // write your building UI
          <div className="upload__image-wrapper">
            <button
              style={
                isDragging
                  ? { color: 'green', borderColor: 'green' }
                  : undefined
              }
              className="flex h-16 w-full items-center justify-center rounded border px-4 drop-shadow-lg"
              onClick={(evt) => {
                evt.preventDefault()

                handleSubmit(onImageUpload)
              }}
              {...dragProps}
            >
              {isDragging ? 'Solte as imagens aqui' : 'Clique ou arraste aqui'}
            </button>
          </div>
        )}
      </ReactImageUploading>
    </>
  )
}
