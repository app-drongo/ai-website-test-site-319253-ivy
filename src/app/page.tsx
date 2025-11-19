import Hero from '@/components/sections/home/Hero'
import Datatable from '@/components/sections/home/Datatable'
import Dashboard from '@/components/sections/home/Dashboard'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="data-table">
        <Datatable />
      </section>
      <section id="dashboard">
        <Dashboard />
      </section>
    </>
  )
}