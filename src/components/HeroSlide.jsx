import { motion } from 'framer-motion';
import { fadeUp, scaleIn } from '../animations';

export default function HeroSlide() {
  const goldShimmerStyle = {
    background: 'linear-gradient(90deg, #8B6210, #c9942a, #ffe8a0, #c9942a, #8B6210)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    display: 'inline-block',
    fontWeight: 'bold'
  };

  return (
    <section style={{ position: 'relative', height: '100svh', overflow: 'hidden' }}>
      {/* Background photo */}
      <img
        src='/couple.jpg'
        alt='Couple'
        loading='eager'
        fetchpriority='high'
        decoding='async'
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 10%',
          zIndex: 1
        }}
      />
      {/* Dark overlay for readability */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.1) 50%, rgba(0,0,0,0.6) 100%)',
        zIndex: 1.5
      }} />

      <div style={{
        position: 'relative',
        zIndex: 2,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        justifyContent: 'space-between',
        padding: '24px 0'
      }}>
        {/* TOP — PV logo + subtitle */}
        <motion.div
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{ padding: '36px 24px 0', textAlign: 'center' }}
        >
          <div style={{
            width: '70px',
            height: '70px',
            borderRadius: '50%',
            border: '2px solid #c9942a',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 12px auto',
            background: 'rgba(253, 248, 240, 0.15)',
            backdropFilter: 'blur(5px)'
          }}>
            <span style={{
              fontFamily: "'Great Vibes', cursive",
              fontSize: '1.8rem',
              color: '#fdf8f0'
            }}>
              H & N
            </span>
          </div>
          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#fdf8f0',
            fontSize: '0.85rem',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            margin: 0
          }}>
            Together with their families
          </p>
        </motion.div>

        {/* SPACER — couple faces visible here */}
        <div style={{ flex: 1, minHeight: '180px' }} />

        {/* BOTTOM — frosted glass block */}
        <motion.div
          variants={scaleIn}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            background: 'rgba(15, 8, 2, 0.55)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(201, 148, 42, 0.3)',
            borderRadius: '16px',
            padding: '24px 24px 36px',
            margin: '0 16px',
            textAlign: 'center',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)'
          }}
        >
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#fdf8f0',
            fontSize: '0.9rem',
            letterSpacing: '5px',
            textTransform: 'uppercase',
            margin: '0 0 12px 0'
          }}>
            The Wedding of
          </h2>

          <div style={{ margin: '10px 0' }}>
            <span style={{
              ...goldShimmerStyle,
              fontFamily: "'Great Vibes', cursive",
              fontSize: '3.2rem',
              lineHeight: 1.1
            }}>
              Haseeb
            </span>
            <span style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#fdf8f0',
              fontSize: '1.5rem',
              margin: '0 12px',
              verticalAlign: 'middle'
            }}>
              &
            </span>
            <span style={{
              ...goldShimmerStyle,
              fontFamily: "'Great Vibes', cursive",
              fontSize: '3.2rem',
              lineHeight: 1.1
            }}>
              Naila
            </span>
          </div>

          <p style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#fdf8f0',
            fontSize: '0.95rem',
            letterSpacing: '2px',
            margin: '18px 0 0 0',
            opacity: 0.9
          }}>
            25 JULY 2026 • VENGARA
          </p>
        </motion.div>
      </div>
    </section>
  );
}
