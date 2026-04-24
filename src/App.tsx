/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Scale, 
  MapPin, 
  Phone, 
  Globe, 
  Users, 
  ShieldCheck, 
  FileCheck, 
  GraduationCap, 
  ArrowRight,
  Menu,
  X,
  Star,
  CheckCircle2,
  Gem,
  Gavel
} from 'lucide-react';

// --- Components ---

const Nav = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Αρχική', href: '#home' },
    { name: 'Το Γραφείο', href: '#about' },
    { name: 'Δίκαιο Αλλοδαπών', href: '#services' },
    { name: 'Άδειες Διαμονής', href: '#permits' },
    { name: 'Επικοινωνία', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-3 shadow-sm' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-10 h-10 bg-brand-green rounded-xl flex items-center justify-center text-white">
            <Scale size={20} />
          </div>
          <div>
            <span className="font-display font-bold text-lg tracking-tight block leading-tight">ΙΩΑΝΝΗΣ Ν. ΓΑΛΑΝΗΣ</span>
            <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-brand-grey block">ΔΙΚΗΓΟΡΟΣ ΣΕΡΡΩΝ</span>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium text-slate-600 hover:text-brand-green transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="tel:6932116272"
            className="bg-brand-green text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:scale-105 transition-transform active:scale-95 shadow-lg shadow-brand-green/20"
          >
            Σύνδεση
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-slate-900"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-slate-900"
                >
                  {link.name}
                </a>
              ))}
              <a 
                href="tel:6932116272"
                className="w-full bg-brand-green text-white py-4 rounded-xl text-center font-bold text-lg"
              >
                Κλήση Τώρα
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const BentoCard = ({ title, description, icon: Icon, className = "", delay = 0 }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    className={`group p-8 rounded-3xl border border-slate-100 bg-white hover:bg-slate-50 transition-all duration-300 hover:-translate-y-2 hover:shadow-premium relative overflow-hidden ${className}`}
  >
    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform text-brand-green">
      <Icon size={120} />
    </div>
    <div className="relative z-10">
      <div className="w-12 h-12 bg-brand-green/5 rounded-2xl flex items-center justify-center text-brand-green mb-6 group-hover:bg-brand-green group-hover:text-white transition-colors duration-300">
        <Icon size={24} />
      </div>
      <h3 className="font-display font-bold text-xl mb-3 text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">{description}</p>
    </div>
  </motion.div>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        {/* Animated Background Mesh */}
        <div className="absolute top-0 left-0 w-full h-full -z-10 bg-slate-50">
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              x: [0, 100, 0],
              y: [0, -50, 0]
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-green/5 blur-[120px] rounded-full"
          />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              x: [0, -100, 0],
              y: [0, 50, 0]
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-grey/5 blur-[100px] rounded-full"
          />
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-2 px-3 py-1 bg-brand-green/5 text-brand-green rounded-full w-fit mb-6 border border-brand-green/10">
              <ShieldCheck size={14} />
              <span className="text-xs font-bold uppercase tracking-wider">Εξειδικευμένο Δικηγορικό Γραφείο</span>
            </div>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] mb-8">
              Ιωάννης Ν. Γαλάνης: <br />
              <span className="text-gradient">Εξειδικευμένη Νομική Καθοδήγηση</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
              Η γέφυρα για το μέλλον σας στην Ελλάδα. Σοβαρότητα, ειλικρίνεια και σταθερά βήματα μέσα από τις δαιδαλώδεις διοικητικές διαδικασίες.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:6932116272"
                className="bg-brand-green text-white px-8 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-brand-green/30 flex items-center justify-center gap-2"
              >
                Προγραμματίστε τη Συμβουλευτική σας Συνάντηση
                <ArrowRight size={20} />
              </motion.a>
              <div className="flex items-center gap-4 px-4 py-3 bg-white rounded-2xl border border-slate-100 shadow-sm">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="client" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex text-yellow-400 gap-0.5">
                    {[1,2,3,4,5].map(i => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  <p className="text-[10px] font-bold text-slate-900 uppercase tracking-tighter">5/5 Αστέρια - Ικανοποιημένοι Πελάτες</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ duration: 1 }}
             className="relative hidden md:block"
          >
            <div className="aspect-square rounded-3xl bg-slate-200 overflow-hidden shadow-2xl relative">
               {/* Abstract decorative element for the lawyer's photo placeholder */}
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-green/20 to-transparent flex items-center justify-center">
                  <Scale size={180} className="text-white/20" />
               </div>
               <img 
                src="https://images.unsplash.com/photo-1556155092-490a1ba16284?q=80&w=2070&auto=format&fit=crop" 
                alt="Professional Lawyer Background" 
                className="w-full h-full object-cover mix-blend-overlay"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Floating stats card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-premium border border-slate-50 max-w-[240px]"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-10 h-10 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green">
                  <Gavel size={20} />
                </div>
                <span className="font-bold text-slate-900">100% Συνιστώμενο</span>
              </div>
              <p className="text-xs text-brand-grey leading-relaxed">
                "Άψογος, Αξιόπιστη επιλογή για κάθε νομικό θέμα αλλοδαπών."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- RELIABILITY FACTOR SECTION --- */}
      <section className="py-20 bg-brand-green text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl font-bold mb-6">Ο Παράγοντας "Αξιοπιστία"</h2>
              <p className="text-brand-light/80 text-lg leading-relaxed mb-8">
                Στο γραφείο μας, η σταθερή παρακολούθηση των νομικών εξελίξεων δεν είναι απλώς μια υποχρέωση, αλλά το κλειδί για την αποτελεσματική διαχείριση των υποθέσεών σας. Κατανοούμε το άγχος της αβεβαιότητας και είμαστε εδώ για να το εκμηδενίσουμε.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-3xl font-bold mb-1">24/7</div>
                  <div className="text-xs text-brand-light/60 uppercase tracking-wider">Παρακολούθηση Εξελίξεων</div>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <div className="text-3xl font-bold mb-1">5.0</div>
                  <div className="text-xs text-brand-light/60 uppercase tracking-wider">Average Rating</div>
                </div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              {[
                "Συνεχής ενημέρωση για τις αλλαγές στον Κώδικα Μετανάστευσης",
                "Προσωπική ενασχόληση με κάθε φάκελο ξεχωριστά",
                "Διαφανής επικοινωνία σε κάθε στάδιο της διαδικασίας",
                "Απόλυτη εχεμύθεια και επαγγελματική δεοντολογία"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                  <CheckCircle2 className="text-brand-light" size={24} />
                  <span className="font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        {/* Abstract background graphics */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 skew-x-[-20deg] pointer-events-none" />
      </section>

      {/* --- SERVICES (RESIDENCE PERMIT HUB) BENTO GRID --- */}
      <section id="permits" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Residence Permit Hub</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg leading-relaxed">
              Παρουσίαση όλων των τύπων αδειών διαμονής με σαφήνεια και νομική ακρίβεια.
            </p>
          </div>

          <div className="grid md:grid-cols-12 gap-8">
            <BentoCard 
              className="md:col-span-8"
              title="Άδειες Διαμονής για Εργασία"
              description="Πλήρης υποστήριξη για εξαρτημένη εργασία, εποχιακή απασχόληση και στελέχη επιχειρήσεων. Αναλαμβάνουμε όλη τη διαδικασία από την αίτηση έως την έκδοση."
              icon={FileCheck}
              delay={0.1}
            />
            <BentoCard 
              className="md:col-span-4"
              title="Επενδυτικές Άδειες"
              description="Golden Visa και άδειες για στρατηγικές επενδύσεις στην Ελλάδα."
              icon={Gem}
              delay={0.2}
            />
            <BentoCard 
              className="md:col-span-4"
              title="Οικογενειακή Επανένωση"
              description="Διαδικασίες για τη διατήρηση της οικογενειακής ενότητας και την έλευση συγγενών."
              icon={Users}
              delay={0.3}
            />
            <BentoCard 
              className="md:col-span-8"
              title="Ανανεώσεις & Μετατροπές"
              description="Επιμελούμαστε την έγκαιρη ανανέωση της άδειάς σας ή τη μετατροπή της σε άλλον τύπο, εξασφαλίζοντας τη συνεχή νόμιμη παραμονή σας στη χώρα."
              icon={Globe}
              delay={0.4}
            />
          </div>
        </div>
      </section>

      {/* --- CITIZENSHIP SPECIALIST SECTION --- */}
      <section id="services" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 md:order-1"
            >
              <div className="aspect-[4/5] rounded-[40px] bg-brand-green/5 overflow-hidden relative border border-slate-100 flex items-center justify-center p-12">
                 <div className="relative z-10 text-center">
                    <div className="w-24 h-24 bg-white rounded-3xl shadow-premium flex items-center justify-center text-brand-green mx-auto mb-8">
                        <GraduationCap size={48} />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">Ελληνική Ιθαγένεια</h3>
                    <p className="text-slate-600 leading-relaxed">
                      Μια εξειδικευμένη διαδικασία που απαιτεί βαθιά γνώση και σωστή προετοιμασία.
                    </p>
                 </div>
                 {/* Decorative background stripes */}
                 <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                    <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-green/20 skew-x-[15deg]" />
                 </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <span className="text-brand-green font-bold uppercase tracking-widest text-sm mb-4 block">Citizenship Specialist</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 leading-tight">
                Κτήση Ελληνικής <br /><span className="text-gradient">Ιθαγένειας</span>
              </h2>
              <div className="space-y-8">
                {[
                  {
                    step: "01",
                    title: "Έλεγχος Προϋποθέσεων",
                    text: "Αναλυτικός έλεγχος των ετών νόμιμης διαμονής, των εγγράφων και της ουσιαστικής ένταξης στην ελληνική κοινωνία."
                  },
                  {
                    step: "02",
                    title: "Προετοιμασία Φακέλου",
                    text: "Συγκέντρωση και οργάνωση όλων των απαραίτητων δικαιολογητικών, μεταφράσεων και πιστοποιητικών."
                  },
                  {
                    step: "03",
                    title: "Καθοδήγηση Τεστ (ΠΕΓΕ)",
                    text: "Υποστήριξη και ενημέρωση για την προετοιμασία των εξετάσεων για την κτήση του Πιστοποιητικού Επάρκειας Γνώσεων για Πολιτογράφηση."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 group">
                    <div className="text-3xl font-display font-bold text-brand-green/20 group-hover:text-brand-green/40 transition-colors">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-xl text-slate-900 mb-2">{item.title}</h4>
                      <p className="text-slate-600 leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
             <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
             >
                <div className="p-10 bg-white rounded-3xl shadow-premium border border-slate-100 relative">
                   <div className="absolute -top-6 -right-6 w-20 h-20 bg-brand-green rounded-2xl flex items-center justify-center text-white rotate-12 shadow-xl">
                      <Star size={40} fill="currentColor" />
                   </div>
                   <h2 className="font-display text-3xl font-bold mb-6">Το Γραφείο μας</h2>
                   <p className="text-slate-600 text-lg leading-relaxed mb-6 italic">
                     "Ο Ιωάννης Ν. Γαλάνης διακρίνεται για την ειλικρίνειά του και την ικανότητά του να εξηγεί απλά ακόμη και τις πιο σύνθετες νομικές διαδικασίες. Ένας πραγματικός σύμμαχος για κάθε αλλοδαπό."
                   </p>
                   <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-brand-green">
                        <Users size={20} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">Ικανοποιημένοι Πελάτες</p>
                        <p className="text-sm text-brand-grey">Social Proof: 5/5 αστέρια</p>
                      </div>
                   </div>
                </div>
             </motion.div>
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
             >
               <h3 className="font-display text-4xl font-bold text-slate-900 mb-6">User-Friendly <span className="text-brand-green">Approach</span></h3>
               <p className="text-slate-600 text-lg leading-relaxed mb-8">
                 Πιστεύουμε ότι η νομική υποστήριξη πρέπει να είναι κατανοητή. Στο γραφείο μας, ο κάθε εντολέας νιώθει ότι "κάποιος τον καταλαβαίνει". Αποφεύγουμε τη δυσνόητη νομική ορολογία και εστιάζουμε στην ουσία: τη δική σας ασφάλεια και νόμιμη διαμονή.
               </p>
               <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="font-medium text-slate-700">Γενική Δικηγορία & Νομικές Συμβουλές</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="font-medium text-slate-700">Νομική υποστήριξη αλλοδαπών</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-brand-green" />
                    <span className="font-medium text-slate-700">Παράσταση ενώπιον αρχών</span>
                  </div>
               </div>
             </motion.div>
          </div>
        </div>
      </section>

      {/* --- CONTACT SECTION --- */}
      <section id="contact" className="py-24 px-6 overflow-hidden relative">
         <div className="max-w-7xl mx-auto relative z-10">
            <div className="grid md:grid-cols-2 gap-12">
               <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
               >
                  <h2 className="font-display text-4xl font-bold mb-8 italic">Επικοινωνήστε μαζί μας</h2>
                  <div className="space-y-6">
                     <div className="flex items-center gap-6 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-14 h-14 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green">
                           <Phone size={24} />
                        </div>
                        <div>
                           <p className="text-xs font-bold text-brand-grey uppercase tracking-widest mb-1">Τηλέφωνο Επικοινωνίας</p>
                           <a href="tel:6932116272" className="text-2xl font-display font-bold text-slate-900 hover:text-brand-green transition-colors">6932 116272</a>
                        </div>
                     </div>
                     <div className="flex items-center gap-6 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-14 h-14 bg-brand-green/10 rounded-xl flex items-center justify-center text-brand-green">
                           <MapPin size={24} />
                        </div>
                        <div>
                           <p className="text-xs font-bold text-brand-grey uppercase tracking-widest mb-1">Τοποθεσία Γραφείου</p>
                           <p className="text-xl font-display font-bold text-slate-900">Δημοσθένους Φλωριά 8, Σέρρες</p>
                        </div>
                     </div>
                  </div>
               </motion.div>

               <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="bg-brand-green/5 p-12 rounded-[40px] border border-brand-green/10 text-center"
               >
                  <div className="w-20 h-20 bg-brand-green rounded-full flex items-center justify-center text-white mx-auto mb-8 shadow-2xl shadow-brand-green/20">
                     <Scale size={32} />
                  </div>
                  <h3 className="font-display text-3xl font-bold text-slate-900 mb-6">Έτοιμοι να ξεκινήσουμε;</h3>
                  <p className="text-slate-600 text-lg mb-10">
                    Μην αφήνετε το νομικό σας μέλλον στην τύχη. Προγραμματίστε μια συνάντηση σήμερα για να συζητήσουμε την υπόθεσή σας.
                  </p>
                  <a 
                    href="tel:6932116272"
                    className="inline-flex items-center gap-3 bg-brand-green text-white px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-premium"
                  >
                     <Phone size={24} />
                     Καλέστε Τώρα
                  </a>
               </motion.div>
            </div>
         </div>
         {/* Background pattern */}
         <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-slate-100 to-transparent -z-10" />
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-white py-12 px-6 border-t border-slate-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-green rounded-lg flex items-center justify-center text-white">
                <Scale size={16} />
              </div>
              <span className="font-display font-bold text-slate-900">ΙΩΑΝΝΗΣ Ν. ΓΑΛΑΝΗΣ</span>
           </div>
           
           <div className="flex flex-wrap justify-center gap-8">
              <a href="#home" className="text-sm font-medium text-slate-500 hover:text-brand-green">Αρχική</a>
              <a href="#about" className="text-sm font-medium text-slate-500 hover:text-brand-green">Το Γραφείο</a>
              <a href="#services" className="text-sm font-medium text-slate-500 hover:text-brand-green">Δίκαιο Αλλοδαπών</a>
              <a href="#permits" className="text-sm font-medium text-slate-500 hover:text-brand-green">Άδειες Διαμονής</a>
           </div>

           <div className="text-slate-400 text-sm font-medium">
             &copy; {new Date().getFullYear()} Δικηγορικό Γραφείο Ιωάννη Ν. Γαλάνη.
           </div>
        </div>
      </footer>
    </div>
  );
}
