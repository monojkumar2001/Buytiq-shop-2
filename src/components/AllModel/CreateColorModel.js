import React, { useState } from 'react'
import toast from 'react-hot-toast'
import LayoutModal from './LayoutModal'
import axios from 'axios'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import { mutate } from 'swr'

const CreateColorModel = ({ mutateColors }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [isModalOpen, setIsModalOpen] = useState(false)
    const { shop } = useShop()

    const { user } = useAuth({ middleware: 'auth' })

    const openModal = () => {
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
    }

    const [inputField, setInputField] = useState({
        color: '',
    })

    const inputsHandler = (e) => {
        e.persist()
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const [isColorStatus, setIsColorStatus] = useState(false)

    const handleColorStatus = () => {
        setIsColorStatus((prevStatus) => !prevStatus)
    }

    const allInfoSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData()
        formData.append('color', inputField.color)
        formData.append('user_id', user.id)
        formData.append('shop_id', shop?.id)
        formData.append('status', isColorStatus ? 1 : 0)

        axios
            .post(`${baseUri}/api/color/store`, formData)
            .then((res) => {
                if (res.data.status === 200) {
                    toast.success('Color created successfully!', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    mutateColors() // Trigger re-fetch after creating the color
                    closeModal()
                    setInputField({ color: '' })
                    setIsColorStatus(false) // Reset the status
                } else {
                    toast.error('I have a problem to submit the form.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch((error) => {
                console.error('Error:', error)
                toast.error('I have a problem to submit the form.', {
                    duration: 4000,
                    position: 'top-right',
                })
            })
    }

    return (
        <>
            <div
                onClick={openModal}
                className="custom-btn-alt create-color-btn"
            >
                New Color
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={allInfoSubmit}>
                        <h1 className="model-item-title">New Color</h1>
                        <div className="form-input-item">
                            <label htmlFor="name">Color Name</label>
                            <input
                                type="text"
                                name="color"
                                id="color"
                                onChange={inputsHandler}
                                value={inputField.color}
                                placeholder="Color Name"
                                required
                            />
                        </div>
                        <div className="d-flex align-items-center gap-2">
                            <label>
                                <input
                                    type="checkbox"
                                    className="toggle-checkbox"
                                    checked={isColorStatus}
                                    onChange={handleColorStatus}
                                />
                                <span className="toggle"></span>
                            </label>
                            <span className="status-label">
                                {isColorStatus ? '[Active]' : '[Inactive]'}
                            </span>
                        </div>
                        <div className="model-btn-items mt-2">
                            <button className="custom-btn-alt" type="submit">
                                Create
                            </button>
                            <button
                                className="close-button"
                                onClick={closeModal}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default CreateColorModel
