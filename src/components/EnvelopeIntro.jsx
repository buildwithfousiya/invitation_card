import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

export default function EnvelopeIntro({ onComplete }) {
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem('invited')) {
      onComplete();
    }
  }, [onComplete]);

  const handleTap = () => {
    setOpened(true);
    setTimeout(() => {
      sessionStorage.setItem('invited', 'true');
      onComplete();
    }, 2000);
  };

  return (
    <div 
      onClick={handleTap} 
      style={{
        position: 'fixed', 
        inset: 0, 
        background: '#f5ece0',
        display: 'flex', 
        flexDirection: 'column',
        alignItems: 'center', 
        justifyContent: 'center', 
        cursor: 'pointer',
        zIndex: 100000
      }}
    >
      <motion.img 
        src='/envelope.png'
        alt='Wedding Invitation Envelope'
        animate={opened ? { y: 80, opacity: 0 } : { y: [0, -12, 0] }}
        transition={opened 
          ? { duration: 0.8, ease: 'easeInOut' } 
          : { repeat: Infinity, duration: 2, ease: 'easeInOut' }
        }
        style={{ 
          width: '80%', 
          maxWidth: '340px', 
          height: 'auto',
          filter: 'drop-shadow(0 10px 20px rgba(74, 34, 8, 0.15))'
        }}
      />
      <motion.div 
        animate={opened ? { opacity: 0 } : { opacity: 1 }}
        style={{ 
          marginTop: '32px', 
          fontFamily: "'Cormorant Garamond', serif", 
          fontSize: '1.25rem', 
          letterSpacing: '3px',
          color: '#4a2208',
          textTransform: 'uppercase',
          fontWeight: 600
        }}
      >
        Tap to Open
      </motion.div>
    </div>
  );
}
