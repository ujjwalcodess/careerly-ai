import { FileText, Briefcase, Target, LayoutDashboard } from 'lucide-react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Card from '../components/Card'
import Footer from '../components/Footer'

const features = [
  { title: 'Resume Analyzer', description: 'Get AI feedback on your resume.', icon: <FileText /> },
  { title: 'Job Tracker', description: 'Track every application.', icon: <Briefcase /> },
  { title: 'Skill Gap', description: 'See which skills to learn next.', icon: <Target /> },
  { title: 'Dashboard', description: 'View your career progress.', icon: <LayoutDashboard /> },
]

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <Hero />
      <section id="features" className="grid gap-6 px-6 pb-20 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <Card key={f.title} title={f.title} description={f.description} image={f.icon} />
        ))}
      </section>
      <Footer />
    </div>
  )
}

export default Home
