import React from 'react'
import Image from 'next/image'
import bin from "@/app/Image/bin-svgrepo-com.svg/"

const Navigation = () => {
    return (
        <header>
            <nav>

                <Image src={bin} className="Imagewrap" alt="Logo" />

                <ul className='Navlink'>
                    <li className='navlinks'><a href='#'>Features</a></li>
                    <li className='navlinks'><a href='#'>How it works</a></li>
                    <li className='navlinks'><a href='#'>Faqs</a></li>
                    <li className='navlinks'><a href='#'>Demos</a></li>
                    <li className='navlinks'><a href='#'>Help</a></li>
                    <li className='navlinks'><a href='#'>Pricing</a></li>
                    <li className='navlinks'><a href='#'>Updates</a></li>
                </ul>

                <ul>
                    <button type='button' className='MenuBtn'>Open in framer</button>
                </ul>
            </nav>
        </header>
    )
}

export default Navigation