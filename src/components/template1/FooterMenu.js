import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { IoHomeOutline, IoSearch } from 'react-icons/io5'
import { MdOutlineLocalGroceryStore, MdCategory } from 'react-icons/md'
import { BsThreeDots } from 'react-icons/bs'
import Link from 'next/link'
import SearchModel from './SearchModel'
import SelectCategory from './SelectCategory'
import FooterSettingModel from './FooterSettingModel'

const FooterMenu = ({ shop, onModalStateChange }) => {
    const router = useRouter()
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const [isCategoryOpen, setIsCategoryOpen] = useState(false)
    const [isSettingOpen, setIsSettingOpen] = useState(false)
    useEffect(() => {
        // যখনই modal state change হবে, parent কে জানাও
        onModalStateChange(isSearchOpen || isCategoryOpen || isSettingOpen)
    }, [isSearchOpen, isCategoryOpen, isSettingOpen])

    const menuItems = [
        {
            name: 'Home',
            href: `/`,
            icon: <IoHomeOutline />,
        },
        {
            name: 'Products',
            href: `/products`,
            icon: <MdOutlineLocalGroceryStore />,
        },
        {
            name: 'Search',
            icon: <IoSearch />,
            onClick: () => setIsSearchOpen(true),
        },
        {
            name: 'Categories',
            icon: <MdCategory />,
            onClick: () => setIsCategoryOpen(true),
        },
        {
            name: 'Menu',
            icon: <BsThreeDots />,
            onClick: () => setIsSettingOpen(!isSettingOpen),
        },
    ]

    return (
        <div className="footer-menu">
            <div className="footer-menu-wrapper">
                <ul role="navigation">
                    {menuItems.map((item, index) => (
                        <li
                            key={index}
                            className={`footer-nav-list ${
                                router.asPath === item.href ||
                                (item.name === 'Search' && isSearchOpen) ||
                                (item.name === 'Categories' && isCategoryOpen)
                                    ? 'active'
                                    : ''
                            }`}>
                            {item.href ? (
                                <Link href={item.href}>
                                    <span className="nav-items">
                                        <span className="icon">
                                            {item.icon}
                                        </span>
                                        <span className="text">
                                            {item.name}
                                        </span>
                                    </span>
                                </Link>
                            ) : (
                                <span
                                    className="nav-items"
                                    onClick={item.onClick}>
                                    <span className="icon">{item.icon}</span>
                                    <span className="text">{item.name}</span>
                                </span>
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            <FooterSettingModel
                shop={shop}
                isSettingOpen={isSettingOpen}
                closeModal={() => setIsSettingOpen(false)}
            />
            {/* Modals */}
            <SearchModel
                shop={shop}
                isOpen={isSearchOpen}
                closeModal={() => setIsSearchOpen(false)}
            />
            <SelectCategory
                shop={shop}
                isOpen={isCategoryOpen}
                closeModal={() => setIsCategoryOpen(false)}
            />
        </div>
    )
}

export default FooterMenu
