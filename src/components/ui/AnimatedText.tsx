import { motion } from 'framer-motion';
import { Typography } from '@mui/material';
import type { TypographyProps } from '@mui/material';

interface AnimatedTextProps extends TypographyProps {
  text: string;
  type?: 'word' | 'char';
  delay?: number;
}

const AnimatedText = ({ text, type = 'word', delay = 0, sx, ...props }: AnimatedTextProps) => {
  const words = text.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: (i = 1) => ({
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: delay * i },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 20,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.div
      style={{ overflow: 'hidden', display: 'flex', flexWrap: 'wrap' }}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      {words.map((word, index) => (
        <Typography
            key={index}
            component={motion.span}
            variants={child}
            sx={{ marginRight: '0.25em', display: 'inline-block', ...sx }}
            {...props}
        >
          {word}
        </Typography>
      ))}
    </motion.div>
  );
};

export default AnimatedText;
