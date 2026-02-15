import React from 'react'
import { Link } from 'react-router'
import CLICKPAK from '../../assets/CLICKPAK.png'

const MainNav = () => {
  return (
    <nav className='absolute top-0 left-0 w-full z-50 bg-white'>
        <div className='mx-auto px-4'>
            <div className='flex justify-between h-16'>
                <div className='flex items-center gap-5'>
                    <Link to={'/'} className='w-20'><img src={CLICKPAK} alt="CLICKPAK" /></Link>
                    <Link to={'/'}><p className='hover:text-gray-500'>หน้าแรก</p></Link>
                    <Link to={'Hotel'}><p className='hover:text-gray-500'>โรงแรม</p></Link>
                </div>
                
                <div className='flex items-center gap-5'>
                    <Link to={'Login_Register'}><button className='bg-blue-500 hover:bg-blue-400 text-white'>เข้าสู่ระบบ/สมัครสมาชิก</button></Link>
                </div>
            </div>
        </div>
    </nav>
  )
}

export default MainNav