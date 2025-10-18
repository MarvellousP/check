import React from 'react'
import Navigation from './component/Navigation/Page'
import Main from './Main/Page'
import Footer from './component/Footer/Page'
import HelpPage from './Help/Page'

const page = () => {
  return (
    <>
      <div className='Landingpage'>
        {/* <Navigation /> */}
        {/* <Main />
   <Footer/> */}
      </div>
      <Navigation />
      <HelpPage />
      <Footer/> 
    </>
  )
}

export default page