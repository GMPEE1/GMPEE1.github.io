import React from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import AdminNav from '@/components/ui/AdminNav'

const Alayout = () => {

  const location = useLocation()

  return (
    <div>
        <AdminNav/>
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
    </div>
  )
}

export default Alayout
