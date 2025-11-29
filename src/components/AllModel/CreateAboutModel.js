import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { mutate } from 'swr' // Ensure mutate is imported correctly
import { useAuth } from '@/hooks/auth'
import LayoutModal from './LayoutModal'
import 'react-quill/dist/quill.snow.css'
import dynamic from 'next/dynamic'
import { useShop } from '@/hooks/ShopContext'
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

const CreateAboutModel = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [isModalOpen, setIsModalOpen] = useState(false)
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    const [inputField, setInputField] = useState({ about_us: '' })

    const inputsHandler = (name, value) => {
        setInputField(prev => ({ ...prev, [name]: value }))
    }
    const allInfoSubmit = async e => {
        e.preventDefault()

        if (!shop) {
            toast.error('Shop information is missing.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        try {
            const formData = new FormData()
            formData.append('about_us', inputField.about_us)
            formData.append('user_id', user.id)
            formData.append('shop_id', shop.id)

            const response = await axios.post(
                `${baseUri}/api/setup-pages/store`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('About Page created successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                closeModal()
                setInputField({ about_us: '' })

                // Trigger SWR revalidation
                mutate(`${baseUri}/api/setup-pages/${shop.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to create About Page.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'An error occurred.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <div
                onClick={openModal}
                className="custom-btn-alt create-category-btn">
                Create About Page
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={allInfoSubmit}>
                        <div className="form-input-wrapper mt-4">
                            <div className="form-input-header">
                                <h2>About Us</h2>
                            </div>
                            <div className="form-input-body">
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="form-input-item">
                                            <label htmlFor="about_us">
                                                About Us
                                            </label>
                                            <ReactQuill
                                                value={inputField.about_us}
                                                onChange={value =>
                                                    inputsHandler(
                                                        'about_us',
                                                        value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4">
                            <p className="pb-2"> Status: </p>
                            <div className="d-flex align-items-center gap-2">
                                <label>
                                    <input
                                        type="checkbox"
                                        className="toggle-checkbox"
                                        checked={isSizeStatus}
                                        onChange={handleSizeStatus}
                                    />
                                    <span className="toggle"></span>
                                </label>
                                <span className="status-label">
                                    {isSizeStatus ? '[Active]' : '[Inactive]'}
                                </span>
                            </div>
                        </div>
                        
                        <div className="model-btn-items">
                            <button className="custom-btn-alt" type="submit">
                                Create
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

export default CreateAboutModel
