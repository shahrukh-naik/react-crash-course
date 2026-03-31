import React from 'react'
import Hero from '../components/Hero'
import HomeCards from '../components/HomCards'
import JobsListings from '../components/JobsLisintgs'
import ViewAllJobs from '../components/ViewAllJobs'

const Homepage = () => {
  return (
    <>
        <Hero />
        <HomeCards/>
        <JobsListings isHome={true}/>
        <ViewAllJobs/>    
    </>
  )
}

export default Homepage