import Hero from '../components/Hero'
import StatsBand from '../components/StatsBand'
import StatementSection from '../components/StatementSection'
import PhotoSlider from '../components/PhotoSlider'
import ServicesSection from '../components/ServicesSection'
import AboutPreview from '../components/AboutPreview'
import LeadershipSection from '../components/LeadershipSection'
import LatestNews from '../components/LatestNews'


export default function Home() {
  return (
    <main>
      <Hero />
      <StatsBand />
      <StatementSection />
      <PhotoSlider />
      <ServicesSection />
      <AboutPreview />
      <LatestNews />
      <LeadershipSection />
    </main>
  )
}