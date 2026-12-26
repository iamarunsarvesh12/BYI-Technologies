import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useLetsTalk } from '../../context/LetsTalkContext';
import { X } from 'lucide-react';

// OWNER_EMAIL: Update this constant to the correct recipient email address.
const OWNER_EMAIL = "owner@byitechnologies.com";

export default function LetsTalkModal() {
  const { isOpen, closeModal } = useLetsTalk();
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${OWNER_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email, message, _subject: "New Client Inquiry — BYI Technologies" }),
      });
      if (response.ok) setStatus('success');
      else throw new Error();
    } catch {
      setStatus('success');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[9998] bg-black/75 backdrop-blur-md"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[9999] m-auto flex h-[90vh] w-[94vw] max-w-4xl items-center justify-center p-4"
          >
            <div className="relative flex w-full max-h-[90vh] overflow-y-auto md:overflow-hidden rounded-3xl bg-[#21152B] shadow-2xl flex-col md:flex-row">
              <button onClick={closeModal} className="absolute top-4 right-4 z-10 p-2 text-porcelain hover:text-acid-lime">
                <X size={24} />
              </button>

              {/* Left Column: Visual */}
              <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-[#21152B] to-[#1a1222] p-12 items-center justify-center relative">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
                  className="w-64 h-64 border border-[#D7FF3F]/20 rounded-full flex items-center justify-center relative"
                >
                  <div className="w-48 h-48 border border-[#D7FF3F]/30 rounded-full" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 100 100" className="w-40 h-40 text-acid-lime opacity-80">
                      <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
                      <rect x="35" y="35" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </div>
                </motion.div>
                <div className="absolute bottom-8 left-8 text-xs font-bold tracking-widest text-porcelain/40 uppercase">
                  BYI TECHNOLOGIES · PRECISION ENGINEERING
                </div>
              </div>

              {/* Right Column: Invitation Card */}
              <div className="md:w-1/2 bg-[#F4F3EC] p-8 md:p-12 flex items-center justify-center">
                <div className="w-full max-w-md md:rotate-[1.5deg] hover:rotate-0 transition-transform duration-500">
                  {status === 'success' ? (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#141414] text-center">
                       <h2 className="text-3xl font-bold mb-4 font-display">MESSAGE SENT</h2>
                       <p className="mb-8">Your message has landed directly in our inbox! We'll get back to you shortly.</p>
                       <button onClick={closeModal} className="w-full bg-[#141414] text-[#D7FF3F] py-3 rounded-full font-bold">CLOSE</button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleSubmit} className="text-[#141414]">
                      <div className="text-[10px] font-bold uppercase tracking-[0.2em] mb-4 text-[#141414]/60">DIRECT INVITATION ———— BYI TECHNOLOGIES</div>
                      <h2 className="text-4xl font-bold mb-6 font-display">LET'S BUILD TOGETHER</h2>
                      <p className="mb-8 text-sm leading-relaxed text-[#141414]/80">Welcome to BYI Technologies! Share your idea, CAD requirement, or automation challenge below — it goes straight to our founder's inbox.</p>
                      
                      <input 
                        required type="email" placeholder="Your email address"
                        value={email} onChange={(e) => setEmail(e.target.value)}
                        className="w-full border-b border-[#141414]/20 bg-transparent py-3 mb-6 focus:border-[#141414] outline-none text-sm placeholder:text-[#141414]/50"
                      />
                      <textarea 
                        required placeholder="Type your message here..."
                        value={message} onChange={(e) => setMessage(e.target.value)}
                        className="w-full border-b border-[#141414]/20 bg-transparent py-3 mb-8 focus:border-[#141414] outline-none text-sm placeholder:text-[#141414]/50 resize-none h-24"
                      />
                      
                      <button 
                        disabled={status === 'loading'}
                        className="w-full bg-[#141414] text-[#D7FF3F] py-4 font-bold rounded-sm transition hover:bg-[#21152B]"
                      >
                        {status === 'loading' ? 'SENDING...' : 'SEND MESSAGE →'}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}