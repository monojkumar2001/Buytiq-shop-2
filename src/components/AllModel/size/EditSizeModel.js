import React, { useState, useEffect } from 'react'
import LayoutModal from '../LayoutModal'
import { FaRegEdit } from 'react-icons/fa'
import axios from 'axios'
import toast from 'react-hot-toast'

const EditSizeModel = ({ sizeId, mutateSizes }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [size, setSize] = useState({ size: '', status: 0 })
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    useEffect(() => {
        if (sizeId) {
            axios
                .get(`${baseUri}/api/size/${sizeId}`)
                .then(response => {
                    setSize(response.data.size)
                })
                .catch(error => {
                    console.error('Error fetching size:', error)
                    toast.error('Failed to fetch size details.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                })
        }
    }, [sizeId, baseUri])

    const openModal = () => {
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
    }

    const handleSizeChange = e => {
        setSize({
            ...size,
            size: e.target.value,
        })
    }

    const handleSizeStatus = () => {
        setSize(prevSize => ({
            ...prevSize,
            status: prevSize.status === 1 ? 0 : 1,
        }))
    }

    const handleUpdate = async e => {
        e.preventDefault()

        try {
            const res = await axios.put(`${baseUri}/api/sizes/${sizeId}`, size)

            if (res.data.status === 200) {
                toast.success('Size updated successfully.', {
                    duration: 4000,
                    position: 'top-right',
                })
                await mutateSizes() // Trigger re-fetch after updating the Size
                closeModal()
            } else {
                toast.error('Failed to update the Size.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('Error:', error)
            toast.error('Failed to update the Size.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <div className="size-item-left" onClick={openModal}>
                <button className="category-edit-btn">
                    <FaRegEdit />
                </button>
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={handleUpdate}>
                        <h1 className="model-item-title">Update Size</h1>
                        <div className="form-input-item">
                            <label htmlFor="size">Size Name</label>
                            <input
                                type="text"
                                name="size"
                                id="size"
                                placeholder="Size Name"
                                value={size.size}
                                onChange={handleSizeChange}
                                required
                            />
                        </div>
                        <div className="d-flex align-items-center gap-2">
                            <label>
                                <input
                                    type="checkbox"
                                    className="toggle-checkbox"
                                    checked={size.status == 1}
                                    onChange={handleSizeStatus}
                                />
                                <span className="toggle"></span>
                            </label>
                            <span className="status-label">
                                {size.status == 1 ? '[Active]' : '[Inactive]'}
                            </span>
                        </div>
                        <div className="model-btn-items mt-2">
                            <button type="submit" className="custom-btn-alt">
                                Update
                            </button>
                            <button
                                type="button"
                                className="close-button"
                                onClick={closeModal}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default EditSizeModel
