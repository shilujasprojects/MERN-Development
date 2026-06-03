import React from 'react';
import { motion } from 'framer-motion';

function Scroll_motion() {
  return (
    <div>
      <motion.h1>Welcome</motion.h1>
      <motion.button 
        initial = {{ opacity : 0.6 }}
        whileHover = {{
            scale : 1.2,
            transition : { duration : 1 },
        }}
        whileTap = {{ scale : 0.9 }}
        whileInView = {{ opacity : 1 }}
      >
       Click! 
      </motion.button>
    </div>
  )
}

export default Scroll_motion
