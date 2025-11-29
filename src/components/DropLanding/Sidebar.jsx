import { Card, ListGroup } from 'react-bootstrap'
import { Droppable, Draggable } from 'react-beautiful-dnd'
import { BsPuzzle } from 'react-icons/bs'
import { IoClose } from 'react-icons/io5'
import { useState } from 'react'
import { RiMenu2Fill } from 'react-icons/ri'

const Sidebar = ({ sections, sidebarVisible, toggleSidebar }) => {
    return (
        <>
            <div className={`sidebar-item ${sidebarVisible ? 'active' : ''}`}>
                <div className="p-3">
                    <div className="mb-2 d-flex align-items-center gap-2 justify-content-between">
                        <h5>
                            <span className="me-2">
                                <BsPuzzle />
                            </span>
                            Page Sections
                        </h5>

                        <button
                            className="close-btn-item"
                            onClick={toggleSidebar}>
                            <IoClose />
                        </button>
                    </div>
                    <Droppable droppableId="sidebar" isDropDisabled={true}>
                        {provided => (
                            <div
                                ref={provided.innerRef}
                                {...provided.droppableProps}>
                                {sections.map((section, index) => (
                                    <Draggable
                                        key={section.id}
                                        draggableId={section.id}
                                        index={index}>
                                        {(provided, snapshot) => (
                                            <Card
                                                className={`section-item mb-3 ${
                                                    snapshot.isDragging
                                                        ? 'shadow-lg'
                                                        : ''
                                                }`}
                                                ref={provided.innerRef}
                                                {...provided.draggableProps}
                                                {...provided.dragHandleProps}>
                                                <Card.Body className="p-3 landing-sidebar">
                                                    <div className="d-flex align-items-center">
                                                        <div className="me-3">
                                                            <span className="fs-4 text-primary-color">
                                                                {section.icon}
                                                            </span>
                                                        </div>
                                                        <div>
                                                            <h6 className="mb-1">
                                                                {section.name}
                                                            </h6>
                                                            <small className="text-muted">
                                                                {
                                                                    section.description
                                                                }
                                                            </small>
                                                        </div>
                                                    </div>
                                                </Card.Body>
                                            </Card>
                                        )}
                                    </Draggable>
                                ))}
                                {provided.placeholder}
                            </div>
                        )}
                    </Droppable>
                </div>
            </div>
            {sidebarVisible && (
                <div
                    className="mobile-menu-overlay position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-md-none"
                    onClick={toggleSidebar}
                    style={{ zIndex: 999 }}></div>
            )}
        </>
    )
}

export default Sidebar
