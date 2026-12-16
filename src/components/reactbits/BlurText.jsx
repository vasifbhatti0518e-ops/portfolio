// BlurText-style text animation using motion/react.
import { motion } from 'motion/react';

export default function BlurText({
  text,
  className = '',
  delay = 90,
  animateBy = 'words',
  direction = 'top',
  threshold = 0.1,
  as: Tag = 'p',
  style,
}) {
  const segments = animateBy === 'words' ? text.split(' ') : text.split('');
  const from = direction === 'top' ? { filter: 'blur(10px)', opacity: 0, y: -24 } : { filter: 'blur(10px)', opacity: 0, y: 24 };

  return (
    <Tag className={className} style={style}>
      {segments.map((seg, i) => (
        <motion.span
          key={i}
          initial={from}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, threshold }}
          transition={{ duration: 0.7, delay: (i * delay) / 1000, ease: [0.22, 1, 0.36, 1] }}
          style={{ display: 'inline-block', willChange: 'transform, filter, opacity' }}
        >
          {seg}
          {animateBy === 'words' && i < segments.length - 1 ? ' ' : ''}
        </motion.span>
      ))}
    </Tag>
  );
}
