import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import React, { useState, useEffect, useCallback } from 'react'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { FaMinus, FaPlus, FaRegEdit } from 'react-icons/fa'
import Cropper from 'react-easy-crop'
const ProductImageGallery = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [imageSrc, setImageSrc] = useState(null)
    const [images, setImages] = useState([])
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [zoom, setZoom] = useState(1) // Default zoom value
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
    const [cropping, setCropping] = useState(false)
    const [canUpload, setCanUpload] = useState(true)
    const [selectedFile, setSelectedFile] = useState(null)
    // Cropping Done
    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels)
    }, [])

    // Apply Cropping and Save Image
    const handleCropDone = async () => {
        const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels)
        setImages([...images, croppedImage])
        setCropping(false)
        setImageSrc(null)
    }

    // Remove an image
    const handleRemoveImage = index => {
        const newImages = [...images]
        newImages.splice(index, 1)
        setImages(newImages)
    }

    const [productGallery, setProductGallery] = useState([])
    const [editingProduct, setEditingProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (shop?.id) {
            fetchProductGallery()
        }
    }, [shop?.id, baseUri])

    // Fetch all Product Gallery for the shop
    const fetchProductGallery = async () => {
        setLoading(true)
        try {
            const response = await axios.get(
                `${baseUri}/api/customer-benefit/${shop.id}`,
            )
            setProductGallery(response.data)
            setCanUpload(response.data.length < 3)
        } catch (error) {
            console.error('Error fetching Product Gallery:', error)
        }
        setLoading(false)
    }

    // Handle file selection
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
    async function getCroppedImg(imageSrc, crop) {
        return new Promise((resolve, reject) => {
            const image = new Image()
            image.src = imageSrc
            image.crossOrigin = 'anonymous'
            image.onload = () => {
                const canvas = document.createElement('canvas')
                const ctx = canvas.getContext('2d')

                canvas.width = 800
                canvas.height = 800
                // Fill the background with white
                ctx.fillStyle = 'white'
                ctx.fillRect(0, 0, canvas.width, canvas.height)

                // Draw the cropped image
                ctx.drawImage(
                    image,
                    crop.x,
                    crop.y,
                    crop.width,
                    crop.height,
                    0,
                    0,
                    800,
                    800,
                )

                // Convert to Blob and return image
                canvas.toBlob(blob => {
                    if (!blob) {
                        console.error('Canvas toBlob failed!')
                        return reject(new Error('Canvas toBlob failed'))
                    }
                    const objectUrl = URL.createObjectURL(blob)
                    resolve(objectUrl)
                }, 'image/jpeg')
            }

            image.onerror = error => reject(error)
        })
    }

    const handleAddProduct = () => {
        setIsModalOpen(true)
        setEditingProduct(null)
    }

    const handleEditProductGallery = product => {
        setIsModalOpen(true)
        setEditingProduct(product)
        setPreview(`${baseUri}/storage/${product.image}`)
    }

    const handleUpload = async e => {
        e.preventDefault()

        if (!selectedFile && !editingProduct) {
            toast.error('Please select an image!', {
                position: 'top-right',
                autoClose: 3000,
            })
            return
        }

        const formData = new FormData()
        formData.append('user_id', user.id)
        formData.append('shop_id', shop.id)

        if (selectedFile) {
            formData.append('image', selectedFile)
        }

        try {
            if (editingProduct) {
                await axios.post(
                    `${baseUri}/api/customer-benefit/${editingProduct.id}`,
                    formData,
                    {
                        headers: { 'Content-Type': 'multipart/form-data' },
                    },
                )
            } else {
                await axios.post(`${baseUri}/api/customer-benefit`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                })
            }

            setIsModalOpen(false)
            toast.success('Product Gallery saved successfully!', {
                position: 'top-right',
                autoClose: 3000,
            })
            fetchproductGallery()
        } catch (error) {
            console.error('Error saving Product Gallery:', error)
        }
    }

    const handleDeleteProductGallery = async id => {
        try {
            await axios.delete(`${baseUri}/api/customer-benefit/${id}`)
            fetchProductGallery()
            toast.success('Product Gallery deleted successfully!', {
                position: 'top-right',
                autoClose: 3000,
            })
        } catch (error) {
            console.error('Error deleting Product Gallery:', error)
            toast.error('Failed to delete Product Gallery!', {
                position: 'top-right',
                autoClose: 3000,
            })
        }
    }

    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Product Gallery</h3>
                    <p>Select up to 5 items for your Product Gallery.</p>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={handleAddProduct}
                    disabled={!canUpload}>
                    <span>
                        {canUpload
                            ? 'Upload Gallery'
                            : 'You have reached the limit'}
                    </span>
                </button>
            </div>

            <div className="custom-element-content">
                {loading ? (
                    <p>Loading Product Gallery...</p>
                ) : productGallery.length === 0 ? (
                    <p>*** No Product Gallery ***</p>
                ) : (
                    <div className="uploaded-images">
                        <div className="product-upload-img-card">
                            {productGallery.map((gallery, index) => (
                                <div
                                    key={index}
                                    className="uploaded-image-container">
                                    <img
                                        src={`${baseUri}/storage/${gallery.image}`}
                                        alt={`uploaded-${index}`}
                                    />
                                    <button
                                        onClick={() => handleRemoveImage(index)}
                                        className="uploaded-image-remove">
                                        <IoCloseSharp />
                                    </button>
                                    <div className="image-actions">
                                        <button
                                            onClick={() =>
                                                handleEditProductGallery(
                                                    gallery,
                                                )
                                            }
                                            className="edit-button category-edit-btn">
                                            <FaRegEdit />
                                        </button>
                                        <DeleteButton
                                            onDelete={() =>
                                                handleDeleteProductGallery(
                                                    gallery.id,
                                                )
                                            }
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="custom-content-wrapper">
                    <form onSubmit={handleUpload}>
                        <h4 className="custom-theme-title">
                            {editingProduct
                                ? 'Edit Product Gallery'
                                : 'Add Product Gallery'}
                        </h4>
                        <div className="product-upload-img">
                            <div className="upload-btn-wrapper">
                                <button className="upload-btn">
                                    <span>
                                        <LuImagePlus />
                                    </span>
                                    Upload Image
                                </button>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageChange}
                                />
                            </div>

                            {/* Cropper Modal */}
                            {cropping && (
                                <div className="model-overlay">
                                    <div className="cropper-modal">
                                        <h4 className="cropper-modal-title">
                                            Custom Resize Your Product Image
                                        </h4>
                                        <div className="cropper-content">
                                            <Cropper
                                                image={imageSrc}
                                                crop={crop}
                                                zoom={zoom}
                                                aspect={1}
                                                onCropChange={setCrop}
                                                onZoomChange={setZoom}
                                                onCropComplete={onCropComplete}
                                                restrictPosition={false}
                                            />
                                            {/* Zoom Controls */}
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
                                                        Math.min(3, prev + 0.1),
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
                                                onClick={() =>
                                                    setCropping(false)
                                                }
                                                className="close-button">
                                                Cancel
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Display Uploaded Images */}
                            <div className="product-upload-img-card">
                                {images.map((image, index) => (
                                    <div
                                        key={index}
                                        className="uploaded-image-container">
                                        <img
                                            src={image}
                                            alt={`uploaded-${index}`}
                                        />
                                        <button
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
                        <div className="model-btn-items mt-3">
                            <button className="custom-btn-alt" type="submit">
                                {editingProduct ? 'Update' : 'Create'}
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </div>
    )
}

export default ProductImageGallery
