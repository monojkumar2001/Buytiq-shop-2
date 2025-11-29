import React, { useState, useEffect } from 'react';
import LayoutModal from './LayoutModal';
import { FaRegEdit } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';
import { mutate } from 'swr';
import { fetcher } from '@/lib/fetcher';
import useSWR from 'swr';

const EditCourierModel = ({ Id, courierId, closeModal, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL;
    const { data, error } = useSWR(
        `${baseUri}/api/courier-edit/${Id}`,
        fetcher
    );


    const [inputField, setInputField] = useState({
        store_id: '',
        client_id: '',
        client_secret: '',
        username: '',
        password: '',
        grant_type: 'password',
    });

    const [isFormValid, setIsFormValid] = useState(false);

    useEffect(() => {
        if (data) {
            // Ensure courier_id is set correctly
            setInputField({
                store_id: data.data.store_id || '',
                client_id: data.data.client_id || '',
                client_secret: data.data.client_secret || '',
                username: data.data.username || '',
                password: data.data.password || '',
                grant_type: data.data.grant_type || 'password',
            });
        }

    }, [data]);

    useEffect(() => {
        let isValid = false;

        if (courierId == '1') {
            const { store_id, client_id, client_secret, username, password } = inputField;
            isValid = store_id && client_id && client_secret && username && password;
        } else if (courierId == '2') {
            const { client_id, client_secret } = inputField;
            isValid = client_id && client_secret;
        }

        setIsFormValid(isValid);
    }, [inputField]);

    const inputsHandler = (e) => {
        e.persist();
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(
                `${baseUri}/api/update-courier/${Id}`,
                inputField
            );
            // Check if status is 200 instead of response.data.success
            if (response.data.status === 200) {
                toast.success('Courier updated successfully!', {
                    duration: 4000,
                    position: 'top-right',
                });
                mutate(`${baseUri}/api/get-couriers/${Id}`); // Refresh SWR cache
                setIsModalOpen(false);
                closeModal();
            } else {
                toast.error('Failed to update courier!');
            }
        } catch (error) {
            toast.error('An error occurred while updating the courier!');
        }
    };


    const openModal = () => {
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="category-item-left" onClick={openModal}>
                <button className="category-edit-btn">
                    <FaRegEdit />
                </button>
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
                <div className="model-content-wrapper">
                    <form onSubmit={handleSubmit}>
                        {courierId == 1 ? (
                            <>
                                <h1 className="model-item-title mb-4">Update Pathao</h1>

                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-input-item">
                                            <label htmlFor="store_id">
                                                Store ID <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="store_id"
                                                id="store_id"
                                                onChange={inputsHandler}
                                                value={inputField.store_id}
                                                placeholder="Enter Your Store ID"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-input-item">
                                            <label htmlFor="client_id">
                                                Client ID <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="client_id"
                                                id="client_id"
                                                placeholder="Enter Your Client ID"
                                                onChange={inputsHandler}
                                                value={inputField.client_id}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-input-item">
                                            <label htmlFor="client_secret">
                                                Client Secret <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Enter your Client Secret"
                                                name="client_secret"
                                                onChange={inputsHandler}
                                                value={inputField.client_secret}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-input-item">
                                            <label htmlFor="username">
                                                Username <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Username/Email"
                                                id="username"
                                                name="username"
                                                onChange={inputsHandler}
                                                value={inputField.username}
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-input-item">
                                            <label htmlFor="password">
                                                Password <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                placeholder="Password"
                                                id="password"
                                                name="password"
                                                onChange={inputsHandler}
                                                value={inputField.password}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="model-btn-items mt-3">
                                    <button
                                        type="submit"
                                        className="custom-btn-alt"
                                        disabled={!isFormValid}>
                                        Update
                                    </button>
                                    <button
                                        type="button"
                                        className="close-button"
                                        onClick={() => {
                                            setIsModalOpen(false);
                                            closeModal();
                                        }}>
                                        Cancel
                                    </button>
                                </div>
                            </>
                        ) : (
                            ''
                        )}

                        {courierId == 2 ? (
                            <>
                                <h1 className="model-item-title mb-4">Update SteadFast</h1>
                                <div className="row">
                                    <div className="col-md-6">
                                        <div className="form-input-item">
                                            <label htmlFor="client_id">
                                                Api Key <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="client_id"
                                                id="client_id"
                                                onChange={inputsHandler}
                                                value={inputField.client_id}
                                                placeholder="Enter Your Api Key"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-6">
                                        <div className="form-input-item">
                                            <label htmlFor="client_secret">
                                                Secret Key <span className="text-danger">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                name="client_secret"
                                                id="client_secret"
                                                placeholder="Enter Your Secret Key"
                                                onChange={inputsHandler}
                                                value={inputField.client_secret}
                                                required
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="model-btn-items mt-3">
                                    <button
                                        type="submit"
                                        className="custom-btn-alt"
                                        disabled={!isFormValid}>
                                        Update
                                    </button>
                                    <button
                                        type="button"
                                        className="close-button"
                                        onClick={() => {
                                            setIsModalOpen(false);
                                            closeModal();
                                        }}>
                                        Cancel
                                    </button>
                                </div>
                            </>
                        ) : (
                            ''
                        )}
                    </form>
                </div>
            </LayoutModal>
        </>
    );
};

export default EditCourierModel;
