import ShopComponent from '@/hooks/ShopComponent'

export default function HomePage({ shop_url }) {
    return (
        <>
            <ShopComponent shop_url={shop_url} page="index" />
        </>
    )
}

export async function getServerSideProps(context) {
    // Capture the host (domain) from the request headers
    const shop_url = context.req.headers.host;  // This will get the current domain name
    return { props: { shop_url } }
}
