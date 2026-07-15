import { motion } from 'framer-motion';
import { fadeUp, scaleIn } from '../animations';

export default function EventSlide({
  label,
  heading,
  headingColor,
  description,
  date,
  time,
  venue,
  dressCode,
  mapsUrl
}) {
  return (
    <section style={{ 
      minHeight: '100svh', 
      background: '#fdf8f0', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      padding: '48px 24px',
      borderBottom: '1px solid rgba(201, 148, 42, 0.15)',
      boxSizing: 'border-box'
    }}>
      <div style={{ maxWidth: '380px', margin: '0 auto', width: '100%' }}>
        {/* Label */}
        <motion.span 
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#c9942a',
            fontSize: '0.8rem',
            letterSpacing: '4px',
            textTransform: 'uppercase',
            display: 'block',
            textAlign: 'center',
            marginBottom: '8px'
          }}
        >
          {label}
        </motion.span>

        {/* Heading */}
        <motion.h2 
          variants={scaleIn}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            fontFamily: "'Great Vibes', cursive",
            color: headingColor,
            fontSize: '3.5rem',
            textAlign: 'center',
            margin: '0 0 16px 0',
            fontWeight: 400,
            lineHeight: 1.1
          }}
        >
          {heading}
        </motion.h2>

        {/* Divider */}
        <motion.div 
          variants={scaleIn}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            width: '60px',
            height: '1px',
            background: '#c9942a',
            margin: '0 auto 24px auto'
          }}
        />

        {/* Description */}
        <motion.p 
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            color: '#4a2208',
            fontSize: '1.05rem',
            textAlign: 'center',
            lineHeight: '1.6',
            margin: '0 0 36px 0',
            fontStyle: 'italic'
          }}
        >
          {description}
        </motion.p>

        {/* Event Details Card */}
        <motion.div 
          variants={fadeUp}
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-80px' }}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(201, 148, 42, 0.2)',
            borderRadius: '12px',
            padding: '24px',
            boxShadow: '0 4px 20px rgba(74, 34, 8, 0.04)',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px'
          }}
        >
          {/* Date & Time */}
          <div style={{ display: 'flex', borderBottom: '1px dashed rgba(201, 148, 42, 0.2)', paddingBottom: '16px' }}>
            <div style={{ flex: 1 }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", color: '#a07855', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Date</span>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", color: '#1a0800', fontSize: '1rem', fontWeight: 600, margin: '4px 0 0 0' }}>{date}</p>
            </div>
            <div style={{ flex: 1, paddingLeft: '16px', borderLeft: '1px solid rgba(201, 148, 42, 0.15)' }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", color: '#a07855', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Time</span>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", color: '#1a0800', fontSize: '1rem', fontWeight: 600, margin: '4px 0 0 0' }}>{time}</p>
            </div>
          </div>

          {/* Venue */}
          <div>
            <span style={{ fontFamily: "'Cormorant Garamond', serif", color: '#a07855', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Venue</span>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", color: '#1a0800', fontSize: '1rem', fontWeight: 600, margin: '4px 0 0 0', lineHeight: '1.4' }}>{venue}</p>
          </div>

          {/* Dress Code */}
          {dressCode && (
            <div style={{ borderTop: '1px dashed rgba(201, 148, 42, 0.2)', paddingTop: '16px' }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", color: '#a07855', fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Dress Code</span>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", color: '#1a0800', fontSize: '0.95rem', fontWeight: 600, margin: '4px 0 0 0' }}>
                <span style={{ color: '#c9942a', marginRight: '6px' }}>♦</span>
                {dressCode}
              </p>
            </div>
          )}
        </motion.div>

        {/* Map Link Button */}
        {mapsUrl && (
          <motion.div 
            variants={fadeUp}
            initial='hidden'
            whileInView='visible'
            viewport={{ once: true, margin: '-80px' }}
            style={{ marginTop: '28px', display: 'flex', justifyContent: 'center' }}
          >
            <a 
              href={mapsUrl}
              target='_blank'
              rel='noopener noreferrer'
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                textDecoration: 'none',
                color: '#ffffff',
                background: '#1a0800',
                border: '1px solid #c9942a',
                padding: '12px 32px',
                borderRadius: '30px',
                fontSize: '0.9rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
                fontWeight: 600,
                boxShadow: '0 4px 15px rgba(26, 8, 0, 0.2)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = '#c9942a';
                e.currentTarget.style.color = '#1a0800';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = '#1a0800';
                e.currentTarget.style.color = '#ffffff';
              }}
            >
              Locate on Map
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
