import { motion } from 'framer-motion';
import { useCountdown } from '../hooks/useCountdown';
import { fadeUp, scaleIn } from '../animations';

export default function CountdownSlide() {
  const { days, hours, minutes, seconds } = useCountdown('2026-07-25T00:00:00');

  const timeBlocks = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Mins', value: minutes },
    { label: 'Secs', value: seconds }
  ];

  return (
    <section style={{ position: 'relative', height: '100svh', overflow: 'hidden' }}>
      {/* Background photo */}
      <img 
        src='/couple2.jpg' 
        alt='Countdown Background'
        loading='eager'
        fetchPriority='high'
        decoding='async'
        style={{
          position: 'absolute', 
          inset: 0,
          width: '100%', 
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 30%',
          zIndex: 1
        }} 
      />
      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.7) 100%)',
        zIndex: 1.5
      }} />

      <div style={{ 
        position: 'relative', 
        zIndex: 2,
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px'
      }}>
        <motion.div 
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{ textAlign: 'center', marginBottom: '40px' }}
        >
          <span style={{ 
            fontFamily: "'Cormorant Garamond', serif", 
            color: '#c9942a', 
            fontSize: '1rem',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '10px'
          }}>
            Save the Date
          </span>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#fdf8f0',
            fontSize: '1.8rem',
            letterSpacing: '2px',
            fontWeight: 400,
            margin: 0
          }}>
            Counting Down
          </h2>
        </motion.div>

        {/* Countdown Grid */}
        <motion.div 
          variants={scaleIn}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '12px',
            width: '100%',
            maxWidth: '360px',
            background: 'rgba(15, 8, 2, 0.6)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(201, 148, 42, 0.25)',
            borderRadius: '16px',
            padding: '24px 16px',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)'
          }}
        >
          {timeBlocks.map((block, idx) => (
            <div key={idx} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '2rem',
                fontWeight: 600,
                color: '#ffe8a0',
                lineHeight: '1.2'
              }}>
                {String(block.value).padStart(2, '0')}
              </div>
              <div style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '0.75rem',
                color: '#fdf8f0',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginTop: '4px',
                opacity: 0.8
              }}>
                {block.label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div 
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{ marginTop: '40px', textAlign: 'center' }}
        >
          <p style={{
            fontFamily: "'Great Vibes', cursive",
            color: '#fdf8f0',
            fontSize: '1.8rem',
            margin: 0
          }}>
            Until we say "I Do"
          </p>
        </motion.div>
      </div>
    </section>
  );
}
