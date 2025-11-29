import ShopComponent from '@/hooks/ShopComponent'

export default function CheckOut({ shop_url }) {
    return (
        <div>
            <ShopComponent shop_url={shop_url} page="checkout" />
        </div>
    )
}

export async function getServerSideProps(context) {
    const shop_url = context.req.headers.host
    return { props: { shop_url } }
}
