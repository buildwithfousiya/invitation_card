import { useEffect, useRef, useState } from 'react';
import { useScroll, useSpring, motion, AnimatePresence } from 'framer-motion';
import EnvelopeIntro from './components/EnvelopeIntro';
import HeroSlide from './components/HeroSlide';
import CountdownSlide from './components/CountdownSlide';
import EventSlide from './components/EventSlide';
import FinalSlide from './components/FinalSlide';

function App() {
  const [inviteOpen, setInviteOpen] = useState(false);
  const audioRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Start music when envelope closes (inviteOpen becomes true)
  useEffect(() => {
    if (inviteOpen && !musicStarted) {
      audioRef.current = new Audio('/music.mp3');
      audioRef.current.loop = true;
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch((err) => {
        console.log('Audio autoplay prevented, user interaction required.', err);
      });
      setMusicStarted(true);
    }
  }, [inviteOpen, musicStarted]);

  // Stop music when tab closes
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Toggle mute function
  const toggleMute = () => {
    if (audioRef.current) {
      audioRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleEnvelopeComplete = () => {
    setInviteOpen(true);
  };

  const events = [
    {
      label: 'THE FIRST HUES OF LOVE',
      heading: 'Mehendi',
      headingColor: '#1e5c2a',
      description: 'Begin with henna, music and beautiful memories.',
      date: '18 June 2026',
      time: '02:00 PM onwards',
      venue: 'Rose Garden Resort, New Delhi',
      dressCode: 'Boho Chic / Vibrant Florals',
      mapsUrl: 'https://maps.google.com/?q=Rose+Garden+Resort+New+Delhi'
    },
    {
      label: 'THE GOLDEN GLOW',
      heading: 'Haldi Ceremony',
      headingColor: '#7a4e00',
      description: 'Laughter, yellow hues, and auspicious blessings.',
      date: '19 June 2026',
      time: '10:00 AM onwards',
      venue: 'Courtyard Lawn, New Delhi',
      dressCode: 'Traditional Yellow / Mustard',
      mapsUrl: 'https://maps.google.com/?q=Courtyard+Lawn+New+Delhi'
    },
    {
      label: 'A SUNSET FEAST',
      heading: 'Haldi Dinner',
      headingColor: '#6b1e48',
      description: 'An evening of delicious delicacies and live music under the stars.',
      date: '19 June 2026',
      time: '07:00 PM onwards',
      venue: 'The Grand Ballroom, New Delhi',
      dressCode: 'Ethnic Festive / Indo-Western',
      mapsUrl: 'https://maps.google.com/?q=Grand+Ballroom+New+Delhi'
    },
    {
      label: 'THE HOLY UNION',
      heading: 'The Wedding',
      headingColor: '#5a3200',
      description: 'Witness the union of two souls as we step into eternity.',
      date: '20 June 2026',
      time: '06:00 PM onwards',
      venue: 'Royal Pavilion Palace, New Delhi',
      dressCode: 'Royal Ethnic Wear / Sherwani & Lehenga',
      mapsUrl: 'https://maps.google.com/?q=Royal+Pavilion+Palace+New+Delhi'
    }
  ];

  return (
    <>
      <AnimatePresence>
        {!inviteOpen && (
          <EnvelopeIntro onComplete={handleEnvelopeComplete} />
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      {inviteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Scroll Progress Bar */}
          <motion.div 
            style={{
              position: 'fixed', 
              right: 0, 
              top: 0,
              width: '3px', 
              height: '100vh',
              background: 'linear-gradient(180deg, #c9942a, #f0d080)',
              transformOrigin: 'top', 
              scaleY, 
              zIndex: 9999
            }} 
          />

          {/* Mute Button */}
          <button 
            onClick={toggleMute} 
            aria-label={isMuted ? "Unmute music" : "Mute music"}
            style={{
              position: 'fixed', 
              top: '16px', 
              right: '16px', 
              zIndex: 99999,
              width: '40px', 
              height: '40px', 
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.35)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255,255,255,0.25)',
              color: 'white', 
              fontSize: '18px', 
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center', 
              justifyContent: 'center',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease'
            }}
          >
            {isMuted ? '🔇' : '🔊'}
          </button>

          {/* Slides */}
          <HeroSlide />
          <CountdownSlide />
          
          {events.map((event, index) => (
            <EventSlide 
              key={index}
              label={event.label}
              heading={event.heading}
              headingColor={event.headingColor}
              description={event.description}
              date={event.date}
              time={event.time}
              venue={event.venue}
              dressCode={event.dressCode}
              mapsUrl={event.mapsUrl}
            />
          ))}

          <FinalSlide />
        </motion.div>
      )}
    </>
  );
}

export default App;
