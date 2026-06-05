import DealsSwiper from "./component/dealsswiper/DealsSwiper";
import AboutCompany from "./component/index/AboutCompany";
import HeroCrousel from "./component/index/HeroCrousel";
import OurPromise from "./component/index/OurPromise";
import Testimonials from "./component/testimonials/Testimonials";
import WOWProvider from "./component/common/wow-provider";

export default function Home() {
  return (
    <>
      <WOWProvider/>
      <HeroCrousel />
      <div className="container-fluid feature bg-light">
        <AboutCompany />
        <OurPromise />
        <DealsSwiper />
        <Testimonials />
      </div>
    </>
  );
}
