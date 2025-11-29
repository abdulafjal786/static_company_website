import React from 'react'
import { HomePage } from './HomePage'
import { About } from './About'
import { Clients } from './Clients'
import { Status } from './Status'
import { Service } from './Service'
import { ContactUs } from './ContactUs'
// import { Team } from './Team'

export const Home = () => {
  return (
    <div>
        <HomePage/>
        <Clients/>
        <About/>
        <Status/>
        <Service/>
        <ContactUs/>
        {/* <Team/> */}
    </div>
  )
}
