import React from 'react'
import Link from 'next/link'

function Navbar() {

    return (

        <>
            <div className='first w-full '>
                <div>
                    <nav className='header justify-between flex mt-4 px-10'>
                        <ul className='flex gap-6'>

                            <Link href="/"  className='bg-yellow-500 p-2 px-10 rounded-xl text-black italic font-bold'><li>Flipkart</li></Link>
                            <Link href="/minutes" target="_blank" className='bg-slate-400 p-2 px-10 rounded-xl text-black italic font-bold'><li>Minutes</li></Link>
                            <Link href="/travel" className='bg-slate-400 p-2 px-10 rounded-xl text-black italic font-bold'><li>Travels</li></Link>
                        </ul>

                        <div>Location not set</div>
                    </nav>
                </div>


                <div className='second mt-3.5 flex gap-15 items-center '>
                    <input className='px-52 text-2xl border-blue-700 border-2' type="text" placeholder='Search For Product , Brand and more' />



                    
                        <div className='relative group'>

                            <button className=' text-2xl rounded-xl py-2 px-2'>Your Account</button>

                            <div className=' bg-white shadow-black shadow-2xl rounded-2xl absolute hidden group-hover:block min-h-[70vh] pl-3 w-70 right-2 space-y-10 text-2xl'>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>My profile</p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Order </p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Coupan</p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Supercoin</p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Notification</p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Log Out</p> </a>
                            </div>

                        </div>

                        <div className='relative group'>
                            <button className=' text-2xl rounded-xl py-2 px-2'>More</button>

                            <div className=' bg-white shadow-black shadow-2xl rounded-2xl absolute hidden group-hover:block min-h-[40vh] pl-3 w-70 right-2 space-y-10 text-2xl'>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Become a seller</p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Notification setting</p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>24*7 Coustoomer Care</p></a>
                                <a href=""><p className='mb-6 hover:bg-blue-200 rounded-xl p-2'>Adverties of Flipkart</p></a>
                            </div>

                        </div>
                            <button className=' text-2xl rounded-xl py-2 px-2'>Cart</button>


                    

                </div>



            </div>
        </>

    )
}

export default Navbar