import { Container } from 'react-bootstrap'
import EditableText from '../EditableText'
import EditableImage from '../EditableImage'
import { useState } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'
import Link from 'next/link'
import { useRouter } from 'next/router'
const HeaderSection = ({
    data,
    onUpdate,
    pageId,
    isViewMode = false,
    sections = [],
}) => {
    const updateButtonText = (index, newText) => {
        const updatedTexts = [...data.buttonTexts]
        updatedTexts[index].text = newText
        onUpdate({ buttonTexts: updatedTexts })
    }
    const router = useRouter()
    const { slug } = router.query
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev)
    }

    console.log('Header data:', data)
    console.log('Sections for navigation:', sections)
    console.log('Dynamic nav items:', dynamicNavItems)

    // Add test function to window for debugging
    if (typeof window !== 'undefined') {
        window.testScroll = sectionId => {
            console.log('Testing scroll to:', sectionId)
            scrollToSection(sectionId)
        }
        window.showAllSections = () => {
            console.log(
                'All sections with IDs:',
                Array.from(document.querySelectorAll('[id]')).map(el => el.id),
            )
            console.log(
                'All view-only-sections:',
                Array.from(document.querySelectorAll('.view-only-section')),
            )
        }
    }
    const closeMenu = () => {
        setIsMenuOpen(false)
    }

    // Scroll to section function
    const scrollToSection = sectionId => {
        console.log('Scrolling to section:', sectionId)

        // Clean the sectionId
        const cleanId = sectionId.replace(/#/g, '').trim()

        // Try different possible ID formats
        const possibleIds = [
            cleanId,
            cleanId.split('-').slice(1).join('-'), // Remove first part if it's type
            cleanId.split('-')[0], // Just the type
            cleanId.split('-').pop(), // Just the ID part
            `#${cleanId}`, // With hash
            `#${cleanId.split('-')[0]}`, // Just type with hash
        ]

        console.log('Trying IDs:', possibleIds)

        let element = null
        for (const id of possibleIds) {
            if (id && id !== 'undefined') {
                // Try without hash first
                const cleanIdToTry = id.replace(/#/g, '')
                element = document.getElementById(cleanIdToTry)
                if (element) {
                    console.log('Found element with ID:', cleanIdToTry)
                    break
                }
            }
        }

        // If still not found, try to find by partial match
        if (!element) {
            const typePart = cleanId.split('-')[0]
            if (typePart) {
                const allSections = document.querySelectorAll(
                    `[id*="${typePart}"]`,
                )
                console.log(
                    `Found ${allSections.length} sections with type: ${typePart}`,
                )
                if (allSections.length > 0) {
                    element = allSections[0]
                    console.log('Using first matching section:', element.id)
                }
            }
        }

        // If still not found, try to find by section type in view-only-section
        if (!element) {
            const typePart = cleanId.split('-')[0]
            if (typePart) {
                const viewSections = document.querySelectorAll(
                    '.view-only-section',
                )
                for (const section of viewSections) {
                    const sectionRenderer = section.querySelector(
                        `[id*="${typePart}"]`,
                    )
                    if (sectionRenderer) {
                        element = sectionRenderer
                        console.log(
                            'Found section in view-only-section:',
                            element.id,
                        )
                        break
                    }
                }
            }
        }

        if (element) {
            console.log('Element found, attempting scroll...')

            // Try scrollIntoView first (more reliable)
            try {
                element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                    inline: 'nearest',
                })
                console.log('Scrolled using scrollIntoView')
            } catch (error) {
                console.log(
                    'scrollIntoView failed, using window.scrollTo:',
                    error,
                )

                // Fallback to window.scrollTo
                const headerHeight = 100
                const elementPosition = element.offsetTop - headerHeight

                console.log('Scrolling to position:', elementPosition)

                window.scrollTo({
                    top: Math.max(0, elementPosition),
                    behavior: 'smooth',
                })
            }
            console.log('Scrolled to element successfully')
        } else {
            console.log('Element not found with any of these IDs:', possibleIds)
            console.log(
                'Available elements with IDs:',
                Array.from(document.querySelectorAll('[id]')).map(el => el.id),
            )
            // Fallback: scroll to top
            window.scrollTo({
                top: 0,
                behavior: 'smooth',
            })
        }
        closeMenu() // Close mobile menu after click
    }

    // Generate dynamic navigation from sections
    const generateNavigation = () => {
        const sectionMap = {
            hero: 'Hero',
            about: 'About',
            features: 'Features',
            product_details: 'Product',
            landing_product: 'Product',
            product_feature: 'Features',
            why_choose_us: 'Why Choose Us',
            testimonials: 'Testimonials',
            pricing: 'Pricing',
            customer_reviews: 'Reviews',
            cta: 'Get Started',
            contact: 'Contact',
            footer: 'Footer',
        }

        // Check if sections is available and is an array
        if (!sections || !Array.isArray(sections)) {
            console.log('No sections available for navigation:', sections)
            return []
        }

        const filteredSections = sections.filter(
            section =>
                section.type !== 'header' &&
                section.type !== 'notice' &&
                section.type !== 'footer' &&
                section.type !== 'simple_footer',
        )

        console.log('Filtered sections for navigation:', filteredSections)

        return filteredSections.map((section, index) => {
            const navItem = {
                text:
                    section.data?.navTitle ||
                    sectionMap[section.type] ||
                    section.type
                        .replace('_', ' ')
                        .replace(/\b\w/g, l => l.toUpperCase()),
                slug: `#${section.type}-${section.id}`,
                sectionId: `${section.type}-${section.id}`,
                sectionType: section.type,
                originalSection: section,
            }
            console.log('Generated nav item:', navItem)
            return navItem
        })
    }

    const dynamicNavItems = generateNavigation()

    // Fallback navigation if no sections are available
    const fallbackNavItems = [
        { text: 'Home', slug: '#home', sectionId: 'home', sectionType: 'hero' },
        {
            text: 'About',
            slug: '#about',
            sectionId: 'about',
            sectionType: 'about',
        },
        {
            text: 'Features',
            slug: '#features',
            sectionId: 'features',
            sectionType: 'features',
        },
        {
            text: 'Contact',
            slug: '#contact',
            sectionId: 'contact',
            sectionType: 'contact',
        },
    ]

    const navItems =
        dynamicNavItems.length > 0 ? dynamicNavItems : fallbackNavItems
    return (
        <section className="header-section">
            <Container>
                <div className="header-wrapper d-flex align-items-center justify-content-between py-2 bg-white">
                    <div className="logo-holder">
                        {isViewMode ? (
                            <Link href={`/`} legacyBehavior>
                                <a>
                                    <EditableImage
                                        src={
                                            data.image ||
                                            'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
                                        }
                                        alt="Logo"
                                        className="header-landing-logo"
                                        isViewMode={true}
                                    />
                                </a>
                            </Link>
                        ) : (
                            <EditableImage
                                src={
                                    data.image ||
                                    'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
                                }
                                onChange={image => onUpdate({ image })}
                                alt="Logo"
                                className="header-landing-logo"
                                isViewMode={false}
                            />
                        )}
                    </div>
                    <div className="d-lg-none">
                        <button
                            className="header-landing-btn p-0"
                            onClick={toggleMenu}>
                            <FaBars size={24} />
                        </button>
                    </div>
                    <div
                        className={`header-landing-menu   ${
                            isMenuOpen ? 'open' : ''
                        }`}>
                        <ul className="list-inline d-flex align-items-center p-0">
                            {navItems.map((navItem, index) => (
                                <li
                                    key={index}
                                    className="list-inline-item mx-3">
                                    <a
                                        href="#"
                                        onClick={e => {
                                            e.preventDefault()
                                            scrollToSection(navItem.sectionId)
                                        }}
                                        className="nav-landing-link nav-link">
                                        <EditableText
                                            tag="span"
                                            value={navItem.text}
                                            onChange={newText => {
                                                // Update the section's navTitle
                                                const sectionIndex = sections.findIndex(
                                                    s =>
                                                        s.id ===
                                                        navItem.sectionId
                                                            .split('-')
                                                            .slice(1)
                                                            .join('-'),
                                                )
                                                if (sectionIndex !== -1) {
                                                    onUpdate({
                                                        navTitle: newText,
                                                        sectionIndex: sectionIndex,
                                                    })
                                                }
                                            }}
                                            placeholder="Section Name"
                                            isViewMode={isViewMode}
                                        />
                                    </a>
                                </li>
                            ))}
                            <li className="mt-2">
                                <a href="#order">
                                    <button
                                        className="custom-btn-alt"
                                        style={{
                                            backgroundColor:
                                                data.color || '#7922e6', // fallback color
                                            transition:
                                                'background-color 0.3s ease',
                                        }}>
                                        Get Started
                                    </button>
                                </a>
                            </li>
                            <div className="d-lg-none">
                                {isMenuOpen && (
                                    <button
                                        className="landing-close-btn"
                                        onClick={toggleMenu}>
                                        <IoClose size={24} />
                                    </button>
                                )}
                            </div>
                        </ul>
                    </div>
                </div>
            </Container>
            {/* Mobile Menu */}
            {isMenuOpen && (
                <div
                    className="mobile-menu-overlay position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-lg-none"
                    style={{ zIndex: 999 }}>
                    <div
                        className="mobile-menu-content position-fixed top-0 end-0 h-100 bg-white p-4"
                        style={{
                            width: '80%',
                            maxWidth: '300px',
                            zIndex: 1000,
                        }}>
                        <div className="d-flex justify-content-between align-items-center mb-4">
                            <h5>Menu</h5>
                            <button
                                className="btn btn-link p-0"
                                onClick={closeMenu}>
                                <IoClose size={24} />
                            </button>
                        </div>
                        <ul className="list-unstyled">
                            {navItems.map((navItem, index) => (
                                <li key={index} className="mb-3">
                                    <a
                                        href="#"
                                        onClick={e => {
                                            e.preventDefault()
                                            scrollToSection(navItem.sectionId)
                                        }}
                                        className="text-decoration-none text-dark fs-5">
                                        {navItem.text}
                                    </a>
                                </li>
                            ))}
                            <li className="mt-2">
                                <a href="#order">
                                    <button
                                        className="custom-btn-alt"
                                        style={{
                                            backgroundColor:
                                                data.color || '#7922e6', // fallback color
                                            transition:
                                                'background-color 0.3s ease',
                                        }}>
                                        Get Started
                                    </button>
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
            )}
        </section>
    )
}

export default HeaderSection
