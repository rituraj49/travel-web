import React from 'react';
import { Box } from '@mui/material';
import type { BoxProps } from '@mui/material';
import { motion } from 'framer-motion';

export interface ScrollRevealProps extends Omit<BoxProps, 'animation' | 'onAnimationStart' | 'onDragStart' | 'onDragEnd' | 'onDrag' | 'ref'> {
  children?: React.ReactNode;
  animation?: 'fade-in-up' | 'scale-up' | 'slide-in-right' | 'slide-in-left' | 'blur-in';
  stagger?: number;
  delay?: number;
  duration?: number;
  threshold?: number;
  hoverTilt?: boolean;
}

const MotionBox = motion(Box as React.ElementType);

const ScrollReveal: React.FC<ScrollRevealProps> = ({ 
  children, 
  animation = 'fade-in-up', 
  stagger = 0,
  delay = 0,
  duration = 0.8,
  threshold = 0.1,
  hoverTilt = false,
  sx,
  ...props 
}) => {
  const variants = {
    hidden: { 
      opacity: 0, 
      y: animation === 'fade-in-up' ? 100 : 0,
      x: animation === 'slide-in-right' ? 100 : animation === 'slide-in-left' ? -100 : 0,
      scale: animation === 'scale-up' ? 0.8 : 0.95,
      rotateX: 15,
      filter: animation === 'blur-in' ? 'blur(20px)' : 'blur(0px)'
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0, 
      scale: 1,
      rotateX: 0,
      filter: 'blur(0px)',
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 80,
        mass: 1.2,
        bounce: 0.1,
        delay: delay + stagger,
        duration: duration
      }
    }
  };

  return (
    <MotionBox
      initial="hidden"
      whileInView="visible"
      whileHover={hoverTilt ? { 
        scale: 1.02, 
        rotateY: 5, 
        rotateX: -5,
        z: 30,
        transition: { duration: 0.3, ease: "easeOut" }
      } : undefined}
      viewport={{ once: true, amount: threshold, margin: "0px 0px -50px 0px" }}
      variants={variants}
      sx={{
        position: 'relative',
        perspective: '1200px',
        transformStyle: 'preserve-3d',
        ...sx
      }}
      {...(props as any)}
    >
      {children}
    </MotionBox>
  );
};

export default ScrollReveal;
