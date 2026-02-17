import Slider from "../components/slider";
import PromoBanner from "../components/promoBanner";
import OurCategories from "../components/ourCategories";
import DealsBanner from "../components/dealsBanner";
import FeaturedProducts from "../components/featuredProducts";
import NewsLetter from "../components/newsLetter";

export default function HomeScreen() {
    return (
        <>
            <Slider />
            <PromoBanner />
            <OurCategories/>
            <DealsBanner/>
            <FeaturedProducts/>
            <NewsLetter/>
            
        </>
    )
}
