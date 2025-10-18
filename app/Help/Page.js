import React from 'react'
import Image from 'next/image'
import house from "@/app/Image//imgi_1_default.png"
import file from "@/app/Image/imgi_2_default.png"
import File from "@/app/Image/imgi_3_default.png"
import question from "@/app/Image/imgi_4_default.png"
import arrow from "@/app/Image/arrow-right-svgrepo-com (2).svg"

const HelpPage = () => {
    return (
        <section className='HelpSection'>
            <div className='Helpsectionwrap'>
                <form className='FormWrap'>
                    {/* <label>Search</label> */}
                    <input type="text" placeholder='Search...' className='Inputwrap' />
                </form>

                <div className='Helpingwrapcomponent'>
                    <div className='Helpingwrapsection'>
                        <h1>Getting Started</h1>
                        <div className='HelpingParagragp'>
                            <p>Configure your Framer Store</p>
                        </div>
                    </div>

                    <div className='Helpingwrapsection'>
                        <h1>Account & Billing</h1>
                        <div className='HelpingParagragp'>
                            <p>How do licenses work?</p>
                            <p>Can I get a refund?</p>
                            <p>Is Framer Configurator a one-time<span className='Firstspan'>purchase a subscription?</span> </p>
                        </div>
                    </div>

                    <div className='Helpingwrapsection'>
                        <h1>Product</h1>
                        <div className='HelpingParagragp'>
                            <p>Set up the component</p>
                            <p>Extra Features</p>
                        </div>
                    </div>

                    <div className='Helpingwrapsection'>
                        <h1>FAQs</h1>
                        <div className='HelpingParagragp'>
                            <p>What's Framer Configurator all about?</p>
                            <p>Can I use Framer Configurator<span className='Firstspan'>without coding?</span> </p>
                            <p>Does Framer Configurator work with<span className='Firstspan'> e-commerce platforms?</span></p>
                        </div>
                    </div>
                </div>
            </div>


            <div className='Innersection'>
                <div className='HelpingWrap'>
                    <h1>How we can help?</h1>
                    <p>Learn how to set up your project to work with Framer Configurator.</p>
                </div>

                <div className='Sectionwrap'>
                    <div className='Wrappersection'>
                        <div className='WrapTextandImagesection'>
                            <Image src={house} className='Imagess' alt='imagewrap' />
                            <h1>Getting Started</h1>
                            <p>Discover hot to get started from scratch : basic setup, first steps, and key project fundamentals.</p>
                        </div>

                        <div className='WrapTextandImagesection'>
                            <Image src={file} className='Imagess' alt='imagewrap' />
                            <h1>Account & Billing</h1>
                            <p>Manage your account, plans, and billing, and learn how to optimize payments and upgrades.</p>
                        </div>
                    </div>

                    <div className='Wrappersections'>
                        <div className='WrapTextandImagesection'>
                            <Image src={File} className='Imagess' alt='imagewrap' />
                            <h1>Product</h1>
                            <p>Make the most of every feature: integrations, customization and more.</p>
                        </div>

                        <div className='WrapTextandImagesection'>
                            <Image src={question} className='Imagess' alt='imagewrap' />
                            <h1>FAQs</h1>
                            <p>Get quick answers to your FAQs and find solutions to make the most out of the tool.</p>
                        </div>
                    </div>
                </div>

                <div className="Lasthelpingcomponent">
                    <div className='Lasthelpingfeatures'>
                        <div className='Lasthelpingfeaturewrap'>
                            <h1>Account & Billing</h1>
                            <p>Can I get a refund?</p>
                        </div>

                        <div>
                            <Image src={arrow} className='Imagesection' alt='logo' />
                        </div>
                    </div>

                    <div className='Lasthelpingfeatures'>
                        <div className='Lasthelpingfeaturewrap'>
                            <h1>Getting Started</h1>
                            <p>Configure your Framer Store</p>
                        </div>

                        <div>
                            <Image src={arrow} className='Imagesection' alt='logo' />
                        </div>
                    </div>

                    <div className='Lasthelpingfeatures'>
                        <div className='Lasthelpingfeaturewrap'>
                            <h1>Product</h1>
                            <p>Set up the component</p>
                        </div>

                        <div>
                            <Image src={arrow} className='Imagesection' alt='logo' />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default HelpPage