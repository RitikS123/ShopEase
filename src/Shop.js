
import './Shop.css';
import Navigation from './Components/Navigation/Navigation';
import HeroSection from './Components/HeroSection/HeroSection';
// import SectionHeading from './Components/Section/SectionHeading/SectionHeading';
import NewArrivals from './Components/Section/NewArrivals';
import content from "./data/content.json"
import Category from './Components/Section/Category/Category';
import Footer from './Components/Footer/Footer';
function Shop() {
  return (
    <div className='app'>
      <Navigation/>
      <HeroSection/>
      {/* <SectionHeading/> */}
      <NewArrivals/>
      {content.categories && content.categories.map((item,idx)=> <Category key={item.title+idx} {...item} />)}
      <Footer content={content.footer}/>
    </div>
  );
}

export default Shop;
