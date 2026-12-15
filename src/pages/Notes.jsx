import React from 'react'
import Navbar from '../components/Navbar'
import WelcomeSection from '../components/WelcomeSection'
import NoteCard from '../components/NoteCard'
import Footer from '../components/Footer'

const Notes = () => {
  return (
    <div className='min-h-screen flex flex-col gap-6 px-8 py-6'>
      <Navbar />
      <WelcomeSection />
      <NoteCard />
      <Footer />
    </div>
  )
}

export default Notes