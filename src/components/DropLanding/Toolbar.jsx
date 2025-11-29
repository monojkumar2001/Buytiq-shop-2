import { Navbar, Nav, Button, Spinner, Dropdown } from 'react-bootstrap'
import { BsArrowClockwise } from 'react-icons/bs'
import { FaRegTrashCan } from 'react-icons/fa6'
import { CiSaveDown2 } from 'react-icons/ci'
import { IoColorPaletteOutline } from 'react-icons/io5'
import { RiMenu2Fill } from 'react-icons/ri'
import { FaPlus } from 'react-icons/fa'

const Toolbar = ({
    onSave,
    onLoad,
    onClear,
    sections,
    isViewMode,
    loading,
    onUpdateAllSections,
    toggleSidebar,
    sidebarVisible,
    availableSections = [],
    onAddSection,
}) => {
    return (
        <Navbar bg="white" className="toolbar px-3 py-2">
            <div
                className="d-flex align-items-center gap-2
            ">
                <button className="menu-toggle-btn" onClick={toggleSidebar}>
                    <RiMenu2Fill />
                </button>
                <div className="d-flex align-items-center gap-2">
                    <img
                        className="menu-toggle-img"
                        src="/assets/img/logo/logo2.png"
                        alt=""
                    />
                    <span className="lg d-none d-md-block menu-toggle-title">
                        BuyTiq Page Builder
                    </span>
                </div>
            </div>

            <Nav className="ms-auto">
                <div className="d-flex align-items-center gap-2">
                    {!isViewMode && (
                        <>
                            <Dropdown>
                                <Dropdown.Toggle
                                    variant="outline-primary"
                                    id="add-section-dropdown">
                                    <FaPlus className="me-1" />
                                    Add Section
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    {availableSections.map(section => (
                                        <Dropdown.Item
                                            key={section.id}
                                            onClick={() =>
                                                onAddSection &&
                                                onAddSection(section)
                                            }>
                                            <span className="me-2">
                                                {section.icon}
                                            </span>
                                            {section.name}
                                        </Dropdown.Item>
                                    ))}
                                </Dropdown.Menu>
                            </Dropdown>

                            <div className="d-flex align-items-center gap-2">
                                <label
                                    htmlFor=""
                                    className="seclection-color-text">
                                    Choose Main Color :
                                </label>
                                <input
                                    className="seclection-color-picker"
                                    type="color"
                                    value={
                                        sections[0]?.data?.color || '#000000'
                                    }
                                    onChange={e =>
                                        onUpdateAllSections({
                                            color: e.target.value,
                                        })
                                    }
                                />
                            </div>
                        </>
                    )}
                    <Button
                        variant="outline-secondary d-none d-md-block"
                        className="me-2"
                        onClick={onLoad}
                        disabled={loading}>
                        <span className="me-1">
                            <BsArrowClockwise />
                        </span>
                        Load
                    </Button>

                    <Button
                        variant="outline-danger"
                        className="me-2"
                        onClick={onClear}
                        disabled={loading}>
                        <span className="me-1">
                            <FaRegTrashCan />
                        </span>
                        Clear
                    </Button>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={onSave}
                    disabled={loading}>
                    {loading ? (
                        <>
                            <Spinner size="sm" className="me-1" />
                            Saving...
                        </>
                    ) : (
                        <>
                            <span className="me-1">
                                <CiSaveDown2 />
                            </span>
                            Save Page
                        </>
                    )}
                </button>
            </Nav>
        </Navbar>
    )
}

export default Toolbar
