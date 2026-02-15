import React from 'react'
import { Link } from 'react-router'
import CLICKPAK from '../../assets/CLICKPAK.png'

const AdminNav = () => {
  return (
    <nav className='absolute top-0 left-0 w-full z-50 bg-white'>
        <div className='mx-auto px-4'>
            <div className='flex justify-between h-16'>
                <div className='flex items-center gap-5'>
                    <Link to={'/admin'} className='w-20'><img src={CLICKPAK} alt="CLICKPAK" /></Link>
                    <Link to={'/admin'}><p className='hover:text-gray-500'>Dashboard</p></Link>
                </div>
                
                <div className='flex items-center gap-5'>
                    <Link to={'/'}><button className='bg-blue-500 hover:bg-blue-400 text-white'>ออกจากระบบ</button></Link>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default AdminNav