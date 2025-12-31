import React, { useRef, useState } from 'react';
import { Button } from '@mui/material';
import type { ButtonProps } from '@mui/material';
import { motion } from 'framer-motion';

const MagneticButton = ({ children, sx, ...props }: ButtonProps) => {
  const ref = useRef<HTMLElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    
    const { clientX, clientY } = e;
    const { width, height, left, top } = ref.current.getBoundingClientRect();
    
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    
    setPosition({ x: x * 0.3, y: y * 0.3 }); // Magnetic strength
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const MotionComponent = props.href ? motion.a : motion.button;

  return (
    <Button
      component={MotionComponent}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      sx={{
        ...sx,
      }}
      {...props}
    >
      {children}
    </Button>
  );
};

export default MagneticButton;
