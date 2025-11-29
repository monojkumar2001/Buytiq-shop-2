import HeroSection from './sections/HeroSection'
import CustomerReviews from './sections/CustomerReviews'
import ProductFeatures from './sections/ProductFeatures'
import WhyChooseUs from './sections/WhyChooseUs'
import CTASection from './sections/CTASection'
import ProductDetailsSection from './sections/ProductDetailsSection'
import HeaderSection from './sections/Header'
import FooterSection from './sections/Footer'
import NoticeBar from './sections/NoticeBar'
import LandingProduct from './sections/LandingProduct'

const SectionRenderer = ({
    section,
    pageId,
    onUpdate,
    isViewMode = false,
    sections = [],
}) => {
    const { type, data } = section

    const sectionComponents = {
        notice: NoticeBar,
        header: HeaderSection,
        hero: HeroSection,
        customer_reviews: CustomerReviews,
        product_feature: ProductFeatures,
        why_choose_us: WhyChooseUs,
        cta: CTASection,
        product_details: ProductDetailsSection,
        footer: FooterSection,
        landing_product: LandingProduct,
    }

    const SectionComponent = sectionComponents[type]

    if (!SectionComponent) {
        return (
            <div className="alert alert-warning">
                Unknown section type: {type}
            </div>
        )
    }

    const sectionId = `${type}-${section.id || 'section'}`
    console.log(
        'SectionRenderer creating section with ID:',
        sectionId,
        'Type:',
        type,
        'Section ID:',
        section.id,
    )

    return (
        <div id={sectionId}>
            <SectionComponent
                data={data}
                pageId={pageId}
                onUpdate={onUpdate}
                isViewMode={isViewMode}
                sections={sections}
            />
        </div>
    )
}

export default SectionRenderer
