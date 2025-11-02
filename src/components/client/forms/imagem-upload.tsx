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
  const maxNumber = 69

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
  }

  function handleSubmit(onImageUpload: any) {
    onImageUpload()
  }

  return (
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
              isDragging ? { color: 'green', borderColor: 'green' } : undefined
            }
            className="flex h-32 w-full items-center justify-center rounded border px-4 drop-shadow-lg"
            onClick={(evt) => {
              evt.preventDefault()

              handleSubmit(onImageUpload)
            }}
            {...dragProps}
          >
            Clique ou arraste aqui
          </button>
          {/* <button onClick={onImageRemoveAll}>Remove all images</button> */}
          {/* <div className="grid grid-cols-4 gap-2">
            {imageList.map((image, index) => (
              <div key={index} className=" items-start">
                <div className="flex h-full justify-center items-center border">
                  <Image
                    src={image['data_url']}
                    alt=""
                    className="aspect-auto"
                    width={150}
                    height={60}
                  />
                </div>
                <div className="flex justify-between image-item__btn-wrapper">
                  <button onClick={() => onImageUpdate(index)}>Update</button>
                  <button onClick={() => onImageRemove(index)}>Remove</button>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      )}
    </ReactImageUploading>
  )
}
