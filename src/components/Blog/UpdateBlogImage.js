import React, { useState, useCallback, useEffect } from 'react'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import Cropper from 'react-easy-crop'
import { FaMinus, FaPlus } from 'react-icons/fa'

// ✅ Return actual File object instead of blob URL
async function getCroppedImg(imageSrc, crop) {
    return new Promise((resolve, reject) => {
        const image = new Image()
        image.src = imageSrc
        image.crossOrigin = 'anonymous'

        image.onload = () => {
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')

            canvas.width = 1200
            canvas.height = 700

            ctx.fillStyle = 'white'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            ctx.drawImage(
                image,
                crop.x,
                crop.y,
                crop.width,
                crop.height,
                0,
                0,
                canvas.width,
                canvas.height,
            )

            canvas.toBlob(blob => {
                if (!blob) return reject(new Error('Canvas toBlob failed'))

                const file = new File([blob], `cropped_${Date.now()}.webp`, {
                    type: 'image/webp',
                })

                resolve(file)
            }, 'image/webp')
        }

        image.onerror = error => reject(error)
    })
}

function UpdateBlogImage({ initialImages = [], images, setImages }) {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [imageSrc, setImageSrc] = useState(null)
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [zoom, setZoom] = useState(1)
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
    const [cropping, setCropping] = useState(false)

    const TARGET_ASPECT_RATIO = 1200 / 700

    useEffect(() => {
        if (initialImages.length > 0 && images.length === 0) {
            setImages(initialImages)
        }
    }, [initialImages, setImages, images])

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = () => {
                setImageSrc(reader.result)
                setCropping(true)
            }
            reader.readAsDataURL(file)
        }
    }

    const onCropComplete = useCallback((_, croppedPixels) => {
        setCroppedAreaPixels(croppedPixels)
    }, [])

    const handleCropDone = async () => {
        if (!imageSrc || !croppedAreaPixels) return

        try {
            const croppedFile = await getCroppedImg(imageSrc, croppedAreaPixels)
            setImages(prev => [...prev, croppedFile]) // ✅ push File
            setCropping(false)
            setImageSrc(null)
            setZoom(1)
            setCrop({ x: 0, y: 0 })
        } catch (error) {
            console.error('Error during cropping:', error)
        }
    }

    const handleRemoveImage = index => {
        const newImages = [...images]
        newImages.splice(index, 1)
        setImages(newImages)
    }

    return (
        <div className="col-md-4 new-product-reverce">
            <div className="form-input-wrapper h-auto">
                <div className="form-input-header">
                    <h2>Blog Images</h2>
                </div>
                <div className="form-input-body">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="product-upload-img">
                                <div className="upload-btn-wrapper">
                                    <button
                                        className="upload-btn"
                                        type="button">
                                        <span>
                                            <LuImagePlus />
                                        </span>
                                        Upload Image
                                    </button>
                                    <small className="mt-2">
                                        Target Size: 1200px x 700px
                                    </small>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                </div>

                                {cropping && (
                                    <div className="model-overlay">
                                        <div className="cropper-modal">
                                            <h4 className="cropper-modal-title">
                                                Custom Resize Your Blog Image
                                            </h4>
                                            <div className="cropper-content">
                                                <Cropper
                                                    image={imageSrc}
                                                    crop={crop}
                                                    zoom={zoom}
                                                    aspect={TARGET_ASPECT_RATIO}
                                                    onCropChange={setCrop}
                                                    onZoomChange={setZoom}
                                                    onCropComplete={
                                                        onCropComplete
                                                    }
                                                    restrictPosition={false}
                                                />
                                            </div>
                                            <div className="zoom-controls">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setZoom(prev =>
                                                            Math.max(
                                                                0.5,
                                                                prev - 0.1,
                                                            ),
                                                        )
                                                    }
                                                    className="close-button">
                                                    <FaMinus /> Zoom Out
                                                </button>
                                                <span>
                                                    {(zoom * 100).toFixed(0)}%
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setZoom(prev =>
                                                            Math.min(
                                                                3,
                                                                prev + 0.1,
                                                            ),
                                                        )
                                                    }
                                                    className="close-button">
                                                    <FaPlus /> Zoom In
                                                </button>
                                            </div>
                                            <div className="model-btn-items mt-3">
                                                <button
                                                    type="button"
                                                    onClick={handleCropDone}
                                                    className="custom-btn-alt">
                                                    Save
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setCropping(false)
                                                        setImageSrc(null)
                                                        setZoom(1)
                                                        setCrop({ x: 0, y: 0 })
                                                    }}
                                                    className="close-button">
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <div className="product-upload-img-card">
                                    {images.map((image, index) => (
                                        <div
                                            key={index}
                                            className="uploaded-image-container">
                                            <img
                                                src={
                                                    typeof image === 'string'
                                                        ? `${baseUri}/${image}`
                                                        : URL.createObjectURL(
                                                              image,
                                                          )
                                                }
                                                alt={`uploaded-${index}`}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleRemoveImage(index)
                                                }
                                                className="uploaded-image-remove">
                                                <IoCloseSharp />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UpdateBlogImage
