import Layout from './Layout'
import useSWR from 'swr'
import Link from 'next/link'
import RelatedPosts from '@/components/Blog/RelatedPosts'
import Head from 'next/head'

// Fetch data from the API endpoint using SWR
const fetcher = url => fetch(url).then(res => res.json())

const SingleBlogPage = ({ shop, blog_slug }) => {
    const userId = shop?.user_id
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const { data, error } = useSWR(`${baseUri}/api/blog/${blog_slug}`, fetcher)
    // const fontUrl = typeof window !== 'undefined' ? window.location.href : ''
    // const [activeTab, setActiveTab] = useState(1)

    // const handleTabClick = index => {
    //     setActiveTab(index)
    // }
    // if (error) return <div>Error loading product details</div>
    // if (!data)
    //     return (
    //         <Layout shop={shop}>
    //             <Head>
    //                 <title> Single Blog BuyTiq</title>
    //             </Head>
    //             <AutoSubmitVisitorData
    //                 user_id={shop?.user_id}
    //                 shop_id={shop?.id}
    //             />
    //             <div className="dynamic-page">
    //                 <section>
    //                     <div className="container">
    //                         <div className="row">
    //                             <div className="col-lg-9">
    //                                 <div className="product-skeleton-loader">
    //                                     <div className="row">
    //                                         <div className="col-md-6">
    //                                             <div className="skeleton-product-img"></div>
    //                                         </div>
    //                                         <div className="col-md-6">
    //                                             <div className="skeleton-product-title"></div>
    //                                             <div className="skeleton-product-price"></div>
    //                                             <div className="skeleton-product-discount"></div>
    //                                             <div className="skeleton-product-stars"></div>
    //                                         </div>
    //                                     </div>
    //                                 </div>
    //                             </div>
    //                         </div>
    //                     </div>
    //                 </section>
    //             </div>
    //         </Layout>
    //     )
    const blog = data?.data

    return (
        <Layout shop={shop}>
            <Head>
                <title>
                    {blog?.title
                        ? `${blog?.title} - Your Shop on BuyTiq`
                        : 'BuyTiq'}
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://${shop?.shop_domain}/single-blog`}
                />
                <link
                    rel="canonical"
                    href={`https://${shop?.shop_domain}/single-blog`}
                />
                <meta
                    name="description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:title"
                    content={`${
                        shop?.meta_title || 'BuyTiq'
                    } - Your Shop on BuyTiq`}
                />
                <meta
                    property="og:image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    property="image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    name="keywords"
                    content={
                        shop?.meta_keyword ||
                        'online shopping, ecommerce, products, deals, sale, shop, BuyTiq, store'
                    }
                />
                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/png"
                    href={`${baseUri}/${shop?.fav_icon || shop?.logo}`}
                />
            </Head>
            <div className="dynamic-page">
                <div className="single-blog-page">
                    <div className="container">
                        <div className="single-blog-header">
                            <div className="blog-content-writter">
                                <ul>
                                    <li>
                                        {blog?.created_at &&
                                            new Date(
                                                blog.created_at,
                                            ).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: '2-digit',
                                                year: 'numeric',
                                            })}
                                    </li>
                                    <li>
                                        <span>POST BY</span> {blog?.shop?.name}
                                    </li>
                                </ul>
                            </div>
                            <h1 className="single-blog-title">{blog?.title}</h1>
                        </div>
                        <div className="single-blog-content-wrapper">
                            <div className="row justify-content-center">
                                <div className="col-lg-9">
                                    <div className="single-blog-img">
                                        <img
                                            src={`${baseUri}/${blog?.image}`}
                                            alt={blog?.title}
                                        />
                                    </div>
                                    <div
                                        className="blog-description"
                                        dangerouslySetInnerHTML={{
                                            __html: blog?.description,
                                        }}></div>
                                </div>
                                {/* <div className="col-lg-3">
                                    <div className="single-blog-right">
                                        <div className="single-blog-category">
                                            <h4>Categories</h4>
                                            <ul>
                                                <li>
                                                    <Link href={'#'}>
                                                        <div className="single-category-link">
                                                            <span>
                                                                Lifestyle
                                                            </span>
                                                            <span>3</span>
                                                        </div>
                                                    </Link>
                                                </li>
                                                <li>
                                                    <Link href={'#'}>
                                                        <div className="single-category-link">
                                                            <span>
                                                                Lifestyle
                                                            </span>
                                                            <span>3</span>
                                                        </div>
                                                    </Link>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="single-blog-category">
                                            <h4>Popular Posts</h4>
                                            <ul>
                                                {}
                                                <Link href={'#'}>
                                                    <li className="single-blog-list">
                                                        <div className="single-blog-list-img">
                                                            <img
                                                                src="/assets/dynamic-images/banner-3.webp"
                                                                alt=""
                                                            />
                                                        </div>
                                                        <div className="single-blog-list-content">
                                                            <span>
                                                                Nov 22, 2018
                                                            </span>
                                                            <p>
                                                                Aliquam
                                                                tincidunt mauris
                                                                eurisus.
                                                                tincidunt mauris
                                                                eurisus.
                                                            </p>
                                                        </div>
                                                    </li>
                                                </Link>
                                                <Link href={'#'}>
                                                    <li className="single-blog-list">
                                                        <div className="single-blog-list-img">
                                                            <img
                                                                src="/assets/dynamic-images/banner-3.webp"
                                                                alt=""
                                                            />
                                                        </div>
                                                        <div className="single-blog-list-content">
                                                            <span>
                                                                Nov 22, 2018
                                                            </span>
                                                            <p>
                                                                Aliquam
                                                                tincidunt mauris
                                                                eurisus.
                                                            </p>
                                                        </div>
                                                    </li>
                                                </Link>
                                            </ul>
                                        </div>
                                    </div>
                                </div> */}
                            </div>
                        </div>

                        {/* <RelatedPosts
                            shop={shop}
                            baseUri={baseUri}
                            category_id={blog.category_id}
                            blog_id={blog.id}
                        /> */}
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default SingleBlogPage
