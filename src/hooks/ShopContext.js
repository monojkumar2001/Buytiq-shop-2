import React, { createContext, useContext } from 'react'
import useSWR from 'swr'
import axios from '@/lib/axios'
import { useAuth } from '@/hooks/auth'

const ShopContext = createContext()

const fetcher = url => axios.get(url).then(res => res.data)

export const ShopProvider = ({ children }) => {
    const { user } = useAuth()

    const { data: shop, error, mutate } = useSWR(
        user ? `/api/user-shop?user_id=${user.id}` : null,
        fetcher,
        {
            dedupingInterval: 600000, // 10 মিনিটের মধ্যে পুনরায় একই API কল করবে না
            revalidateOnFocus: false, // ট্যাবে ফিরে এলে পুনরায় রিকোয়েস্ট পাঠাবে না
            shouldRetryOnError: false, // যদি API ত্রুটি দেয়, তাহলে বারবার চেষ্টা করবে না
        },
    )

    return (
        <ShopContext.Provider
            value={{ shop, isLoading: !error && !shop, error, mutate }}>
            {children}
        </ShopContext.Provider>
    )
}

export const useShop = () => useContext(ShopContext)
