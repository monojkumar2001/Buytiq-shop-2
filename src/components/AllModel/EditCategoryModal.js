import React, { useState, useEffect } from 'react'
import LayoutModal from './LayoutModal'
import { FaRegEdit } from 'react-icons/fa'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import { mutate } from 'swr' // Make sure to import mutate if you're using SWR
import { IoCloseSharp } from 'react-icons/io5'

const EditCategoryModal = ({ categoryId, closeModal, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [category, setCategory] = useState(null)
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [isCategoryStatus, setIsCategoryStatus] = useState(false)

    // Loading and Progress State
    const [loading, setLoading] = useState(false) // Loading state for the form submission
    const [progress, setProgress] = useState(0) // Progress state for the file upload

    useEffect(() => {
        if (categoryId) {
            axios
                .get(`${baseUri}/api/categories/${categoryId}`)
                .then(response => {
                    const fetchedCategory = response.data.category
                    setCategory(fetchedCategory)
                    setIsCategoryStatus(fetchedCategory.status === 1)

                    if (fetchedCategory.image) {
                        setPreview(
                            `${baseUri}/category_images/${fetchedCategory.image}`,
                        )
                    }
                })
                .catch(error => {
                    console.error('Error fetching category:', error)
                })
        }
    }, [categoryId])

    const openModal = () => {
        setIsModalOpen(true)
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    const handleUpdate = async e => {
        e.preventDefault()

        if (!category || !category.name) {
            toast.error('Category name is required.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        const formData = new FormData()
        formData.append('name', category.name)
        formData.append('status', isCategoryStatus ? 1 : 0)

        if (selectedFile) {
            formData.append('image', selectedFile)
        }

        setLoading(true) // Set loading to true
        setProgress(0) // Reset progress

        try {
            const response = await axios.post(
                `${baseUri}/api/categories/${categoryId}`,
                formData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: progressEvent => {
                        if (progressEvent.total) {
                            setProgress(
                                Math.round(
                                    (progressEvent.loaded * 100) /
                                        progressEvent.total,
                                ),
                            )
                        }
                    },
                },
            )

            if (response.data.status === 200) {
                toast.success('Category updated successfully.', {
                    duration: 4000,
                    position: 'top-right',
                })
                setIsModalOpen(false)
                closeModal()
                mutate(`${baseUri}/api/categories?user_id=${user?.id}`)
            } else {
                toast.error(
                    response.data.error || 'Failed to update the category.',
                    { duration: 4000, position: 'top-right' },
                )
            }
        } catch (error) {
            console.error('Error updating category:', error)
            toast.error('An error occurred. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false) // Stop loading after the request completes
        }
    }

    return (
        <>
            <div className="category-item-left" onClick={openModal}>
                <button className="category-edit-btn">
                    <FaRegEdit />
                </button>
            </div>
            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="model-content-wrapper">
                    <form onSubmit={handleUpdate}>
                        <h1 className="model-item-title">Update Category</h1>
                        {category && (
                            <>
                                <div className="form-input-item mt-4">
                                    <div className="product-upload-img">
                                        <div className="upload-btn-wrapper">
                                            <button className="upload-btn">
                                                <span>
                                                    <LuImagePlus />
                                                </span>
                                                Category Image
                                            </button>
                                            <input
                                                type="file"
                                                name="image"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                            />
                                        </div>

                                        {preview && (
                                            <div className="uploaded-image-container">
                                                <div className="uploaded-image-container-img">
                                                    <img
                                                        src={preview}
                                                        alt="Selected Product"
                                                    />
                                                </div>
                                                <button
                                                    onClick={() =>
                                                        setPreview('')
                                                    }
                                                    className="uploaded-image-remove">
                                                    <IoCloseSharp />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                    <small>
                                        {' '}
                                        N.B: Recommended Image size is 120 x 120
                                        pixels.
                                    </small>
                                </div>
                                <div className="form-input-item">
                                    <label htmlFor="name">Category Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        placeholder="Category Name"
                                        value={category.name}
                                        onChange={e =>
                                            setCategory({
                                                ...category,
                                                name: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                </div>
                                <div className="mt-3">
                                    <p className="pb-2"> Status: </p>
                                    <div className="d-flex align-items-center gap-2">
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={isCategoryStatus}
                                                onChange={() =>
                                                    setIsCategoryStatus(
                                                        prevStatus =>
                                                            !prevStatus,
                                                    )
                                                }
                                            />
                                            <span className="toggle"></span>
                                        </label>
                                        <span className="status-label">
                                            {isCategoryStatus
                                                ? '[Active]'
                                                : '[Inactive]'}
                                        </span>
                                    </div>
                                </div>

                                {loading && (
                                    <div className="progress-wrapper">
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${progress}%`,
                                            }}></div>
                                        <small>Uploading... {progress}%</small>
                                    </div>
                                )}
                            </>
                        )}
                        <div className="model-btn-items mt-3">
                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading ? 'Updating...' : 'Update'}
                            </button>
                            <button
                                type="button"
                                className="close-button"
                                onClick={() => {
                                    setIsModalOpen(false)
                                    closeModal()
                                }}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default EditCategoryModal
