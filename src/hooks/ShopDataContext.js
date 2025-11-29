// context/ShopDataContext.js
import React, { createContext, useState, useEffect, useContext } from 'react'
import { useRouter } from 'next/router'

const ShopDataContext = createContext()

export const ShopDataProvider = ({ children }) => {
    const [shopData, setShopData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const { shop_url } = useRouter().query

    useEffect(() => {
        const fetchShopData = async () => {
            if (shop_url) {
                try {
                    const res = await fetch(
                        `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/view-shop/${shop_url}`,
                    )
                    const data = await res.json()

                    if (data.shop) {
                        setShopData(data.shop)
                        // Update the CSS variable only after fetching data
                        if (data.shop.color) {
                            document.documentElement.style.setProperty(
                                '--primary-color',
                                data.shop.color,
                            )
                        }
                    } else {
                        setError('Shop not found')
                    }
                } catch (err) {
                    setError('Error fetching shop data')
                } finally {
                    setLoading(false)
                }
            }
        }

        fetchShopData()
    }, [shop_url])

    return (
        <ShopDataContext.Provider value={{ shopData, loading, error }}>
            {children}
        </ShopDataContext.Provider>
    )
}

export const useShopData = () => useContext(ShopDataContext)
