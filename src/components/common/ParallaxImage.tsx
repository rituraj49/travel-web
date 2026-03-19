import React, { useRef } from 'react';
import { Box } from '@mui/material';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

interface ParallaxImageProps {
  src: string;
  speed?: number;
}

const ParallaxImage: React.FC<ParallaxImageProps> = ({ src, speed = 0.15 }) => {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const springConfig = { stiffness: 400, damping: 90, mass: 1 };
  const scrollSpring = useSpring(scrollYProgress, springConfig);

  const maxOffset = speed * 120; // Increased range
  const y = useTransform(scrollSpring, [0, 1], [`-${maxOffset}%`, `${maxOffset}%`]);

  return (
    <Box ref={ref} sx={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 0, pointerEvents: 'none' }}>
      <motion.div
        style={{
          position: 'absolute',
          top: '-20%',
          left: '-10%',
          width: '120%',
          height: '140%',
          backgroundImage: `url(${src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          y,
          willChange: 'transform'
        }}
      />
    </Box>
  );
};

export default ParallaxImage;
