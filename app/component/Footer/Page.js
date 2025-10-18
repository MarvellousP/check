import React from 'react'
import Image from 'next/image'
import Bin from "@/app/Image/bin-svgrepo-com.svg"

const Footer = () => {
  return (
    <footer>
      <div className='Footsection'>
        <div className='Footerwrap'>
          <div className='Footersection'>
            <h1>E-commerce on Framer was never this easy</h1>
            <p>A powerful tool designed to sell products dynamically in Framer-no third-party tools required.</p>
          </div>

          <div className='FooterBtnWrap'>
            <button type='button' className='Footerbtn'>Open in framer</button>
          </div>
        </div>

        <div className='LastSection'>
          <div className='sectionfoot'>
            <Image src={Bin} className='FooterImage' alt='image ' />

            <div className='InputandBtn'>
              <form>
                <input type='text' placeholder='name@email.com' className='InputWrap' />
              </form>

              <button type='button' className='BtnWrap'>Subscribe</button>
            </div>

          </div>


          <div className='Footersecondwrap'>
            <div className='Footerwrapsection'>
              <ul className='Footercomponent'>
                <li className='Footercomponentnav'><a href="#">Features</a></li>
                <li className='Footercomponentnav'><a href="#">How it works</a></li>
                <li className='Footercomponentnav'><a href="#">Faqs</a></li>
                <li className='Footercomponentnav'><a href="#">Demos</a></li>
                <li className='Footercomponentnav'><a href="#">Help</a></li>
                <li className='Footercomponentnav'><a href="#">Pricing</a></li>
              </ul>
            </div>

            <div className='Footerwrapsection'>
              <ul className='Footercomponents'>
                <li className='Footercomponentnav'><a href="#">Privacy Policy</a></li>
                <li className='Footercomponentnav'><a href="#">Cooking Policy</a></li>
                <li className='Footercomponentnav'><a href="#">Terms & Conditions</a></li>
              </ul>
            </div>
          </div>

          <p className='Paragragphtext'>Made with ♥︎ by Omamegbe Marvellous Garuba</p>
        </div>


      </div>


    </footer>
  )
}

export default Footer