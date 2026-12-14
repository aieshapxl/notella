import React from 'react'
import Navbar from '../components/Navbar'
import WelcomeSection from '../components/WelcomeSection'
import NoteCard from '../components/NoteCard'

const Notes = () => {
  return (
    <div className='min-h-screen flex flex-col gap-6 px-8 py-6'>
      <Navbar />
      <WelcomeSection />
      <NoteCard />
    </div>
  )
}

export default Notes