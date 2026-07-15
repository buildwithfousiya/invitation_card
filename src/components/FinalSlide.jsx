import { motion } from 'framer-motion';
import { fadeUp, scaleIn } from '../animations';

export default function FinalSlide() {
  const goldShimmerStyle = {
    background: 'linear-gradient(90deg, #8B6210, #c9942a, #ffe8a0, #c9942a, #8B6210)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block',
    fontWeight: 'bold'
  };

  return (
    <section style={{ 
      minHeight: '100svh', 
      background: '#1a0800', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      alignItems: 'center',
      padding: '48px 24px',
      boxSizing: 'border-box',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Decorative border */}
      <div style={{
        position: 'absolute',
        inset: '16px',
        border: '1px solid rgba(201, 148, 42, 0.3)',
        pointerEvents: 'none',
        borderRadius: '8px',
        zIndex: 1
      }} />

      <div style={{ maxWidth: '380px', margin: '0 auto', width: '100%', textAlign: 'center', zIndex: 2 }}>
        <motion.div
          variants={scaleIn}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
        >
          <span style={{ 
            fontFamily: "'Great Vibes', cursive", 
            fontSize: '4.5rem', 
            color: '#c9942a',
            display: 'block',
            lineHeight: 1.1,
            marginBottom: '20px'
          }}>
            Thank You
          </span>
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#fdf8f0',
            fontSize: '1.2rem',
            lineHeight: '1.6',
            margin: '0 0 40px 0'
          }}
        >
          Your presence and blessings would mean the world to us. Please join us in celebrating our union.
        </motion.p>

        {/* Wedding Hashtag */}
        <motion.div
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
        >
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#fdf8f0',
            fontSize: '0.8rem',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            opacity: 0.7,
            margin: '0 0 8px 0'
          }}>
            Share the Love
          </p>
          <span style={{
            ...goldShimmerStyle,
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '1.25rem',
            letterSpacing: '1px'
          }}>
            #HaseebWedsNaila
          </span>
        </motion.div>
      </div>
    </section>
  );
}
