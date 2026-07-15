import './styles.css'
import HeroSection from '@/components/Hero/Hero'
import AboutMeSection from '@/components/AboutMe/AboutMeSection'
import SkillList from '@/components/Skills/SkillList'
import ExperienceList from '@/components/Experiences/ExperienceList'
import FeaturedProjectList from '@/components/Projects/FeaturedProjectList'
import FeaturedBlogList from '@/components/Blogs/FeaturedBlogList'
import TestimonialList from '@/components/Testimonials/TestimonialList'
import ContactSection from '@/components/Contact/ContactSection'

export default async function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutMeSection />
      <ExperienceList />
      <SkillList />
      <FeaturedProjectList />
      <FeaturedBlogList />
      <TestimonialList />
      <ContactSection />
    </>
  )
}
