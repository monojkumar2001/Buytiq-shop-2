import ShopComponent from '@/hooks/ShopComponent'

export default function Products({ shop_url }) {
    return (
        <div>
            <ShopComponent shop_url={shop_url} page="products" />
        </div>
    )
}

export async function getServerSideProps(context) {
    // const { shop_url } = context.params
    const shop_url = context.req.headers.host
    return { props: { shop_url } }
}
