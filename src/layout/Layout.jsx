import MainNav from '@/components/ui/MainNav'
import Footer from "@/components/ui/Footer";
import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Layout = () => {

  const location = useLocation()

  return (
    <div>
      <MainNav/>
      <hr />

      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -40 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <Outlet/>
        </motion.main>
      </AnimatePresence>

      <Footer/>
    </div>
  )
}

export default Layout
