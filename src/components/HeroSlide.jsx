import { motion } from 'framer-motion';
import { fadeUp, scaleIn } from '../animations';

export default function HeroSlide() {
  const goldShimmerStyle = {
    background: '#4f0d0dff',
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

      <div style={{
        position: 'relative',
        zIndex: 2,
        height: '100%',
        width: '100%'
      }}>
        {/* Main Content Stack anchored to the top ring */}
        <div style={{
          position: 'absolute',
          top: '22%',
          left: 0,
          right: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '16px',
          padding: '0 24px'
        }}>
          {/* TOP — PV logo + subtitle */}
          <motion.div
            variants={fadeUp}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: '-80px' }}
            style={{ textAlign: 'center', width: '100%' }}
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
                fontSize: '1.2rem',
                color: '#4e1c1cff'
              }}>
                H & N
              </span>
            </div>
            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#4e1c1cff',
              fontSize: '0.85rem',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              margin: '10px 0px 0px 0px'
            }}>
              Together with their families
            </p>
          </motion.div>

          {/* BOTTOM — frosted glass block */}
          <motion.div
            variants={scaleIn}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: '-80px' }}
            style={{
              width: '100%',
              maxWidth: '380px',
              padding: '16px 20px 24px',
              textAlign: 'center',
            }}
          >
            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#000000ff',
              fontSize: '0.85rem',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              margin: '0 0 8px 0'
            }}>
              The Nikkah of
            </h2>

            <div style={{ margin: '6px 0' }}>
              <span style={{
                ...goldShimmerStyle,
                fontFamily: "'Great Vibes', cursive",
                fontSize: '2.6rem',
                lineHeight: 1.8
              }}>
                Hazeeb
              </span>
              <span style={{
                fontFamily: "'Cormorant Garamond', serif",
                color: '#302114ff',
                fontSize: '1.5rem',
                margin: '0px 10px 0px 10px',
                verticalAlign: 'super'
              }}>
                &
              </span>
              <span style={{
                ...goldShimmerStyle,
                fontFamily: "'Great Vibes', cursive",
                fontSize: '2.6rem',
                lineHeight: 1.8
              }}>
                Naila
              </span>
            </div>

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              color: '#000000ff',
              fontSize: '1rem',
              letterSpacing: '2px',
              margin: '12px 0 0 0',
              opacity: 0.9
            }}>
              25 JULY 2026 • VENGARA
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
