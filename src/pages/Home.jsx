import HeroSection from '../components/home/HeroSection.jsx'
import PopularPlaces from '../components/home/PopularPlaces.jsx'
import WhyCambodia from '../components/home/WhyCambodia.jsx'
import BestTimeToVisit from '../components/home/BestTimeToVisit.jsx'
import DifferentPlaces from '../components/home/DifferentPlaces.jsx'

// Home is a page made by combining smaller components.
function Home() {
  return (
    <>
      <HeroSection />
      <PopularPlaces />
      <WhyCambodia />
      <BestTimeToVisit />
      <DifferentPlaces />
    </>
  )
}

export default Home
