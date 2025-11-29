// pages/_app.js
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
import '../style/Layout.css'
import '../style/globals.css'
import '../style/bootstrap.min.css'
import '../style/master.css'
import { Toaster } from 'react-hot-toast'
import { ShopProvider } from '@/hooks/ShopContext'
import { ShopDataProvider } from '@/hooks/ShopDataContext'
import Head from 'next/head'

const App = ({ Component, pageProps }) => {
    useEffect(() => {
        AOS.init()
        // Dynamically import Bootstrap's JS (only once)
        import('bootstrap/dist/js/bootstrap.bundle.min.js')
    }, [])

    // Ensure that layout is defined
    const Layout = Component.layout || (({ children }) => <>{children}</>)

    return (
        <>
            <Head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <ShopDataProvider>
                <ShopProvider>
                    <Layout>
                        <Toaster />
                        <Component {...pageProps} />
                    </Layout>
                </ShopProvider>
            </ShopDataProvider>
        </>
    )
}

export default App
