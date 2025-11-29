import React, { useState, useEffect } from 'react';
import LayoutModal from './LayoutModal';
import { FaRegEdit } from 'react-icons/fa';
import axios from 'axios';
import toast from 'react-hot-toast';

const EditColorModel = ({ colorId, mutateColors }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [color, setColor] = useState({ color: '', status: 0 });
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL;

    useEffect(() => {
        if (colorId) {
            axios
                .get(`${baseUri}/api/color/${colorId}`)
                .then(response => {
                    setColor(response.data.color);
                })
                .catch(error => {
                    console.error('Error fetching color:', error);
                    toast.error('Failed to fetch color details.', {
                        duration: 4000,
                        position: 'top-right',
                    });
                });
        }
    }, [colorId, baseUri]);

    const openModal = () => {
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
    };

    const handleColorChange = (e) => {
        setColor({
            ...color,
            color: e.target.value,
        });
    };

    const handleColorStatus = () => {
        setColor(prevColor => ({
            ...prevColor,
            status: prevColor.status === 1 ? 0 : 1,
        }));
    };

    const handleUpdate = async e => {
        e.preventDefault();

        try {
            const res = await axios.put(`${baseUri}/api/colors/${colorId}`, color);

            if (res.data.status === 200) {
                toast.success('Color updated successfully.', {
                    duration: 4000,
                    position: 'top-right',
                });
                await mutateColors(); // Trigger re-fetch after updating the color
                closeModal();
            } else {
                toast.error('Failed to update the color.', {
                    duration: 4000,
                    position: 'top-right',
                });
            }
        } catch (error) {
            console.error('Error:', error);
            toast.error('Failed to update the color.', {
                duration: 4000,
                position: 'top-right',
            });
        }
    };

    return (
        <>
            <div className="color-item-left" onClick={openModal}>
                <button className="category-edit-btn">
                    <FaRegEdit />
                </button>
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={handleUpdate}>
                        <h1 className="model-item-title">Update Color</h1>
                        <div className="form-input-item">
                            <label htmlFor="color">Color Name</label>
                            <input
                                type="text"
                                name="color"
                                id="color"
                                placeholder="Color Name"
                                value={color.color}
                                onChange={handleColorChange}
                                required
                            />
                        </div>
                        <div className="d-flex align-items-center gap-2">
                            <label>
                                <input
                                    type="checkbox"
                                    className="toggle-checkbox"
                                    checked={color.status == 1}
                                    onChange={handleColorStatus}
                                />
                                <span className="toggle"></span>
                            </label>
                            <span className="status-label">
                                {color.status == 1 ? '[Active]' : '[Inactive]'}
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
    );
};

export default EditColorModel;
