import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, MapPin, CheckCircle, Mail, User, Users, Sparkles } from 'lucide-react';
import { WEDDING_DETAILS } from '../weddingData';

interface RsvpModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RsvpModal: React.FC<RsvpModalProps> = ({ isOpen, onClose }) => {
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [attendance, setAttendance] = useState<'attending' | 'declining'>('attending');
  const [guestCount, setGuestCount] = useState('1');
  const [dietary, setDietary] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-forest-900 border border-champagne-500/35 p-6 sm:p-8 text-ivory-100 shadow-[0_25px_80px_rgba(0,0,0,0.9)]"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-full text-champagne-300 hover:text-white hover:bg-forest-800 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <div className="space-y-6">
                <div className="text-center space-y-1">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-gold-400 font-sans block">
                    CELEBRATE WITH US
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl text-ivory-50 gold-text-gradient font-light">
                    Wedding RSVP
                  </h2>
                  <p className="text-xs text-champagne-200/80 font-light">
                    Kindly respond by {WEDDING_DETAILS.rsvpDeadline}
                  </p>
                </div>

                {/* Event Summary Box */}
                <div className="p-4 rounded-2xl bg-forest-850 border border-champagne-500/20 space-y-3 text-xs text-champagne-100 font-light">
                  <div className="flex items-start gap-3">
                    <Calendar className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-ivory-100">{WEDDING_DETAILS.weddingDate}</p>
                      <p className="text-champagne-300/80">Ceremony: {WEDDING_DETAILS.ceremonyTime} • Reception: {WEDDING_DETAILS.receptionTime}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-ivory-100">{WEDDING_DETAILS.ceremonyVenue}</p>
                      <p className="text-champagne-300/80">{WEDDING_DETAILS.ceremonyAddress}</p>
                    </div>
                  </div>
                </div>

                {/* RSVP Form */}
                <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
                  {/* Attendance Selector */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setAttendance('attending')}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        attendance === 'attending'
                          ? 'bg-gold-500/20 border-gold-400 text-gold-300 font-medium'
                          : 'bg-forest-850 border-champagne-500/20 text-champagne-300/80'
                      }`}
                    >
                      Joyfully Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttendance('declining')}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        attendance === 'declining'
                          ? 'bg-red-500/20 border-red-400 text-red-200 font-medium'
                          : 'bg-forest-850 border-champagne-500/20 text-champagne-300/80'
                      }`}
                    >
                      Regretfully Decline
                    </button>
                  </div>

                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[11px] text-champagne-300 uppercase tracking-wider block">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-4 h-4 text-champagne-400/60" />
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-forest-850 border border-champagne-500/25 text-ivory-100 placeholder:text-champagne-400/40 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[11px] text-champagne-300 uppercase tracking-wider block">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-4 h-4 text-champagne-400/60" />
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-forest-850 border border-champagne-500/25 text-ivory-100 placeholder:text-champagne-400/40 focus:outline-none focus:border-gold-400"
                      />
                    </div>
                  </div>

                  {attendance === 'attending' && (
                    <>
                      {/* Guest Count */}
                      <div className="space-y-1">
                        <label className="text-[11px] text-champagne-300 uppercase tracking-wider block">
                          Number of Guests Attending
                        </label>
                        <div className="relative">
                          <Users className="absolute left-3 top-3 w-4 h-4 text-champagne-400/60" />
                          <select
                            value={guestCount}
                            onChange={(e) => setGuestCount(e.target.value)}
                            className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-forest-850 border border-champagne-500/25 text-ivory-100 focus:outline-none focus:border-gold-400"
                          >
                            <option value="1">1 Guest</option>
                            <option value="2">2 Guests</option>
                            <option value="3">3 Guests</option>
                            <option value="4">4 Guests</option>
                          </select>
                        </div>
                      </div>

                      {/* Dietary notes */}
                      <div className="space-y-1">
                        <label className="text-[11px] text-champagne-300 uppercase tracking-wider block">
                          Dietary Preferences / Note for the Couple
                        </label>
                        <input
                          type="text"
                          value={dietary}
                          onChange={(e) => setDietary(e.target.value)}
                          placeholder="Vegetarian, gluten-free, or loving message"
                          className="w-full px-3 py-2.5 rounded-xl bg-forest-850 border border-champagne-500/25 text-ivory-100 placeholder:text-champagne-400/40 focus:outline-none focus:border-gold-400"
                        />
                      </div>
                    </>
                  )}

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-400 hover:to-gold-500 text-forest-900 font-sans font-semibold text-xs tracking-[0.15em] uppercase shadow-lg shadow-gold-500/25 transition-all duration-300 active:scale-95 cursor-pointer mt-4"
                  >
                    Submit RSVP
                  </button>
                </form>

                <p className="text-[11px] text-center text-champagne-300/70 font-light">
                  For inquiries, please contact {WEDDING_DETAILS.rsvpContact} at{' '}
                  <span className="text-gold-300">{WEDDING_DETAILS.rsvpEmail}</span>
                </p>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-14 h-14 rounded-full bg-gold-500/20 border border-gold-400/50 flex items-center justify-center mx-auto text-gold-400">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl text-ivory-50 gold-text-gradient font-light">
                  Thank You, {guestName}!
                </h3>
                <p className="text-sm text-champagne-100 font-light max-w-xs mx-auto">
                  {attendance === 'attending'
                    ? 'Your RSVP has been joyfully recorded. We cannot wait to celebrate with you in the enchanted garden!'
                    : 'We have received your message. You will be dearly missed at the celebration.'}
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-full bg-forest-800 border border-champagne-500/35 text-champagne-200 text-xs font-sans tracking-wider uppercase hover:bg-forest-750 transition-all cursor-pointer"
                  >
                    Return to Invitation
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
