import React, { useState, useEffect } from 'react';
const kitchenBasketImg = '/src/assets/images/kitchen_basket_1782976331651.jpg';
const aluminiumWindowImg = '/src/assets/images/aluminium_window_1782976344374.jpg';
const modernKitchenBg = '/src/assets/images/modern_kitchen_bg_1782976788875.jpg';
const luxuryWardrobeBg = '/src/assets/images/luxury_wardrobe_bg_1782976803658.jpg';
const aluminiumViewBg = '/src/assets/images/aluminium_view_bg_1782976818008.jpg';
const premiumHandlesHardware = '/src/assets/images/premium_handles_hardware_1782976829238.jpg';
const magicCornerImg = '/src/assets/images/magic_corner_system_1782977695846.jpg';
const lemansCornerImg = '/src/assets/images/lemans_corner_system_1782977714870.jpg';
const dishRackImg = '/src/assets/images/dish_rack_system_1782977833355.jpg';
const rollingShutterImg = '/src/assets/images/rolling_shutter_system_1782977930937.jpg';
const pantryPulloutImg = '/src/assets/images/pantry_pullout_system_1782978066272.jpg';
const tandemBoxImg = '/src/assets/images/tandem_box_drawers_1782978165818.jpg';
const waterfallSinkImg = '/src/assets/images/waterfall_kitchen_sink_1782980277906.jpg';
const silentChimneyImg = '/src/assets/images/silent_bldc_chimney_1782980587484.jpg';
const luxorBLDCImg = '/src/assets/images/luxor_bldc_chimney_1782980770953.jpg';
const kiaFilterlessImg = '/src/assets/images/kia_filterless_chimney_1782980975518.jpg';
const pyramidChimneyImg = '/src/assets/images/pyramid_chimney_1782991830932.jpg';
const curvedGlassChimneyImg = '/src/assets/images/curved_glass_chimney_1782991847140.jpg';
const boxTshapeChimneyImg = '/src/assets/images/box_tshape_chimney_1782991861971.jpg';
const builtinHob3bImg = '/src/assets/images/builtin_hob_3b_1782992166290.jpg';
const builtinHob4bImg = '/src/assets/images/builtin_hob_4b_1782992180688.jpg';
const tabletopCooktopImg = '/src/assets/images/tabletop_cooktop_1782992206232.jpg';
const linkedSlidingDoorRailsImg = '/src/assets/images/linked_sliding_door_rails_1782992707566.jpg';
const glassDoorProfileSectionsImg = '/src/assets/images/glass_door_profile_sections_1782992831868.jpg';
const premiumTowerBoltsImg = '/src/assets/images/premium_tower_bolts_1782993029388.jpg';
const premiumDoorLocksImg = '/src/assets/images/premium_door_locks_1782993304545.jpg';
const curtainTrackRailsImg = '/src/assets/images/curtain_track_rails_1782993518723.jpg';
const luxuryDoorHandlesImg = '/src/assets/images/luxury_door_handles_1782993782542.jpg';
const premiumCabinetHandlesImg = '/src/assets/images/premium_cabinet_handles_1782993892831.jpg';
const premiumButtHingesImg = '/src/assets/images/premium_butt_hinges_1782994158355.jpg';
const hydraulicSoftCloseHingesImg = '/src/assets/images/hydraulic_soft_close_hinges_1782994278893.jpg';
import { 
  Menu, 
  X, 
  ChevronRight, 
  Phone, 
  Mail, 
  MapPin, 
  Check, 
  Percent, 
  Layers, 
  Sliders, 
  Maximize, 
  VolumeX, 
  Thermometer, 
  ShieldCheck, 
  Sparkles, 
  Info, 
  Compass, 
  ChevronDown, 
  Lock, 
  Grid, 
  ClipboardList,
  Flame,
  Wind,
  Plus,
  Minus,
  MessageSquare,
  ArrowRight,
  Eye,
  Trash2,
  Cpu
} from 'lucide-react';

// Interfaces
interface Product {
  id: string;
  name: string;
  category: 'kitchen' | 'wardrobe' | 'aluminium';
  subCategory?: string;
  description: string;
  features: string[];
  discount: string;
  tags?: string[];
  recommended?: boolean;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  productName: string;
  category: string;
  date: string;
  status: 'new' | 'contacted' | 'closed';
  details?: Record<string, any>;
}

export default function App() {
  // Navigation states: 'home' | 'kitchen' | 'wardrobe' | 'aluminium' | 'custom-aluminium' | 'owner-dashboard'
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cornerType, setCornerType] = useState<'magic' | 'lemans'>('magic');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Inquiry Modal States
  const [isInquiryModalOpen, setIsInquiryModalOpen] = useState(false);
  const [inquiryProduct, setInquiryProduct] = useState<{ name: string; category: string; details?: any } | null>(null);
  const [leadForm, setLeadForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Basket Customizer Modal States
  const [isBasketCustomizerOpen, setIsBasketCustomizerOpen] = useState(false);
  const [basketType, setBasketType] = useState<'Wire' | 'PREMIUM'>('Wire');
  const [basketStyle, setBasketStyle] = useState<'Plain Basket' | 'Cup & Saucer' | 'Cutlery' | 'Plate Basket' | 'Wicker Basket'>('Plain Basket');
  const [basketQuantity, setBasketQuantity] = useState(1);
  const [basketWidth, setBasketWidth] = useState('15 inches');
  const [basketDepth, setBasketDepth] = useState('20 inches');

  // Leads state
  const [leads, setLeads] = useState<Lead[]>([]);
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminError, setAdminError] = useState('');

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Load inquiries from localStorage
  useEffect(() => {
    const savedLeads = localStorage.getItem('gt_leads');
    if (savedLeads) {
      try {
        setLeads(JSON.parse(savedLeads));
      } catch (e) {
        console.error('Failed to parse leads', e);
      }
    }
  }, []);

  // Save inquiries to localStorage
  const saveLeadsToStorage = (updatedLeads: Lead[]) => {
    setLeads(updatedLeads);
    localStorage.setItem('gt_leads', JSON.stringify(updatedLeads));
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Open general or product inquiry
  const handleOpenInquiry = (productName: string, category: string, details?: any) => {
    setInquiryProduct({ name: productName, category, details });
    setLeadForm({
      name: '',
      email: '',
      phone: '',
      message: details 
        ? `I am interested in ${productName}. Specifications: ${JSON.stringify(details)}`
        : `I would like to get more information and a formal quote for ${productName}.`
    });
    setIsInquiryModalOpen(true);
  };

  // Open specialized basket customizer
  const handleOpenBasketCustomizer = (type: 'Wire' | 'PREMIUM') => {
    setBasketType(type);
    setIsBasketCustomizerOpen(true);
  };

  // Handle inquiry submit
  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.phone) {
      showToast("Please provide at least a name and phone number.");
      return;
    }

    const newLead: Lead = {
      id: 'lead_' + Date.now(),
      name: leadForm.name,
      email: leadForm.email,
      phone: leadForm.phone,
      message: leadForm.message,
      productName: inquiryProduct?.name || 'General Inquiry',
      category: inquiryProduct?.category || activeTab,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'new',
      details: inquiryProduct?.details
    };

    const updated = [newLead, ...leads];
    saveLeadsToStorage(updated);
    setIsSubmitted(true);
    showToast("Inquiry submitted successfully!");
    setTimeout(() => {
      setIsInquiryModalOpen(false);
      setIsSubmitted(false);
    }, 2000);
  };

  // Basket customizer inquiry trigger
  const handleBasketInquirySubmit = () => {
    const specs = {
      basketMaterial: `${basketType} Basket System`,
      style: basketStyle,
      quantity: basketQuantity,
      dimensions: `${basketWidth} W x ${basketDepth} D`
    };
    setIsBasketCustomizerOpen(false);
    handleOpenInquiry(`${basketType} Basket (${basketStyle})`, 'Modular Kitchen', specs);
  };

  // Admin / Owner Auth
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminEmail) {
      setAdminError('Please enter your email.');
      return;
    }
    if (adminPassword === 'guideline123' || adminPassword === 'admin') {
      setIsAdminAuthenticated(true);
      setAdminError('');
    } else {
      setAdminError('Invalid email or password. Try password "admin" or "guideline123".');
    }
  };

  const handleUpdateLeadStatus = (leadId: string, status: 'new' | 'contacted' | 'closed') => {
    const updated = leads.map(l => l.id === leadId ? { ...l, status } : l);
    saveLeadsToStorage(updated);
    showToast(`Lead status updated to ${status}`);
  };

  const handleDeleteLead = (leadId: string) => {
    if (confirm("Are you sure you want to delete this lead?")) {
      const updated = leads.filter(l => l.id !== leadId);
      saveLeadsToStorage(updated);
      showToast("Lead deleted.");
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-slate-100 font-sans flex flex-col selection:bg-amber-500 selection:text-black">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-amber-500 text-black px-6 py-3 rounded shadow-xl font-bold tracking-wide flex items-center gap-2 border border-amber-400 animate-bounce">
          <Sparkles className="w-5 h-5 animate-spin" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-black/85 backdrop-blur-md border-b border-white/10 px-4 md:px-8 py-5 flex justify-between items-center transition-all">
        <div className="cursor-pointer" onClick={() => setActiveTab('home')}>
          <h1 className="text-xl md:text-2xl font-light tracking-[0.25em] uppercase text-amber-400 font-serif">
            Guideline Traders
          </h1>
          <p className="text-[9px] md:text-[10px] tracking-widest text-slate-400 uppercase mt-0.5">
            Premium Hardware, Modular Kitchens & Aluminium Systems
          </p>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <button 
            onClick={() => { setActiveTab('home'); setIsMobileMenuOpen(false); }}
            className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-all ${activeTab === 'home' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'}`}
          >
            Home
          </button>
          <button 
            onClick={() => { setActiveTab('kitchen'); setIsMobileMenuOpen(false); }}
            className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-all ${activeTab === 'kitchen' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'}`}
          >
            Modular Kitchen
          </button>
          <button 
            onClick={() => { setActiveTab('wardrobe'); setIsMobileMenuOpen(false); }}
            className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-all ${activeTab === 'wardrobe' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'}`}
          >
            Wardrobe Hardware
          </button>
          <button 
            onClick={() => { setActiveTab('aluminium'); setIsMobileMenuOpen(false); }}
            className={`text-xs tracking-widest uppercase pb-1 border-b-2 transition-all ${activeTab === 'aluminium' ? 'border-amber-400 text-amber-400' : 'border-transparent text-slate-400 hover:text-white'}`}
          >
            Aluminium Systems
          </button>
          <button 
            onClick={() => { setActiveTab('custom-aluminium'); setIsMobileMenuOpen(false); }}
            className={`text-xs tracking-widest uppercase px-3 py-1 bg-amber-500/10 border border-amber-400/30 text-amber-300 rounded hover:bg-amber-500 hover:text-black transition-all ${activeTab === 'custom-aluminium' ? 'bg-amber-400 text-black border-amber-400' : ''}`}
          >
            Custom Aluminium Page
          </button>
        </nav>

        {/* Call & Dashboard Utilities */}
        <div className="hidden lg:flex items-center gap-4">
          <button 
            onClick={() => handleOpenInquiry('General Consultation', 'General')}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all shadow-md shadow-amber-500/10"
          >
            Get Consultation
          </button>
          
          <button
            onClick={() => setActiveTab(activeTab === 'owner-dashboard' ? 'kitchen' : 'owner-dashboard')}
            title="Business Leads Login"
            className={`p-2 rounded-full border transition-all ${activeTab === 'owner-dashboard' ? 'bg-amber-500 text-black border-amber-500' : 'bg-zinc-900 text-slate-400 border-white/5 hover:text-amber-400'}`}
          >
            <ClipboardList className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile menu toggle */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={() => setActiveTab(activeTab === 'owner-dashboard' ? 'kitchen' : 'owner-dashboard')}
            className={`p-2 rounded border ${activeTab === 'owner-dashboard' ? 'bg-amber-500 text-black border-amber-500' : 'bg-zinc-900 text-slate-400 border-white/5'}`}
          >
            <ClipboardList className="w-4 h-4" />
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="text-slate-200 hover:text-amber-400 transition-all p-1"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* MOBILE MENU DRAWER */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[77px] z-30 bg-[#0c0c0c] border-b border-white/10 p-6 flex flex-col gap-5 animate-fadeIn">
          <button 
            onClick={() => { setActiveTab('home'); setIsMobileMenuOpen(false); }}
            className={`text-sm tracking-widest uppercase py-3 border-b text-left ${activeTab === 'home' ? 'border-amber-400 text-amber-400' : 'border-white/5 text-slate-300'}`}
          >
            Home Portal
          </button>
          <button 
            onClick={() => { setActiveTab('kitchen'); setIsMobileMenuOpen(false); }}
            className={`text-sm tracking-widest uppercase py-3 border-b text-left ${activeTab === 'kitchen' ? 'border-amber-400 text-amber-400' : 'border-white/5 text-slate-300'}`}
          >
            Modular Kitchen Hardware
          </button>
          <button 
            onClick={() => { setActiveTab('wardrobe'); setIsMobileMenuOpen(false); }}
            className={`text-sm tracking-widest uppercase py-3 border-b text-left ${activeTab === 'wardrobe' ? 'border-amber-400 text-amber-400' : 'border-white/5 text-slate-300'}`}
          >
            Wardrobe Hardware
          </button>
          <button 
            onClick={() => { setActiveTab('aluminium'); setIsMobileMenuOpen(false); }}
            className={`text-sm tracking-widest uppercase py-3 border-b text-left ${activeTab === 'aluminium' ? 'border-amber-400 text-amber-400' : 'border-white/5 text-slate-300'}`}
          >
            Aluminium Doors & Windows
          </button>
          <button 
            onClick={() => { setActiveTab('custom-aluminium'); setIsMobileMenuOpen(false); }}
            className={`text-sm tracking-widest uppercase py-3 border-b text-left text-amber-300 ${activeTab === 'custom-aluminium' ? 'border-amber-400 text-amber-400' : 'border-white/5'}`}
          >
            ★ Custom Aluminium Doors & Windows Page
          </button>
          
          <div className="mt-4 flex flex-col gap-4">
            <button 
              onClick={() => { setIsMobileMenuOpen(false); handleOpenInquiry('General Consultation', 'General'); }}
              className="w-full py-3 bg-amber-500 text-black text-xs font-black uppercase tracking-[0.15em] rounded text-center"
            >
              Inquire Now
            </button>
            <div className="text-center text-[11px] text-slate-500">
              Guideline Traders • Premium Architectural Solutions
            </div>
          </div>
        </div>
      )}

      {/* MAIN BODY AREA */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
        
        {/* BANNER PROMOTION */}
        <div className="mb-10 p-6 md:p-8 bg-gradient-to-r from-zinc-950 via-zinc-900 to-black rounded-lg border border-white/5 relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] uppercase font-bold tracking-widest">
              <Percent className="w-3.5 h-3.5" /> Exclusive Partner Pricing
            </div>
            <h2 className="text-xl md:text-2xl font-serif text-white tracking-wide">
              Architectural Hardware & Interior Customization
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl">
              We provide builders, architects, and direct customers custom-engineered modular components with absolute premium finishes and zero compromise on materials.
            </p>
          </div>
          <div className="bg-zinc-900/90 border border-amber-500/30 px-6 py-4 rounded flex flex-col items-center justify-center text-center backdrop-blur-sm shrink-0">
            <span className="text-xs tracking-widest text-slate-400 uppercase">OFFICIAL OFFER</span>
            <span className="text-xl md:text-2xl font-bold text-amber-400 tracking-tighter mt-1">UP TO 50% - 60% OFF</span>
            <span className="text-[9px] uppercase tracking-widest text-slate-500 mt-1">ON ALL MAXIMUM RETAIL PRICES (MRP)</span>
          </div>
        </div>

        {/* 0. HOME PORTAL TAB */}
        {activeTab === 'home' && (
          <div className="space-y-12 animate-fadeIn">
            {/* HERO BRAND UNIT */}
            <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-zinc-950 via-zinc-900 to-black border border-white/10 p-8 md:p-16 flex flex-col justify-center min-h-[480px] shadow-2xl">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
              
              <div className="max-w-2xl space-y-6 relative z-10">
                <span className="text-xs font-mono tracking-[0.3em] uppercase text-amber-500">WHOLESALE DISTRIBUTION PARTNER</span>
                <h1 className="text-4xl md:text-6xl font-light tracking-wide text-white uppercase font-serif leading-tight">
                  Premium Architectural <span className="text-amber-400 font-medium">Hardware</span> & Systems
                </h1>
                <p className="text-sm md:text-base text-slate-400 leading-relaxed max-w-xl">
                  Guideline Traders delivers custom-engineered modular kitchen components, luxury wardrobe accessories, and bespoke European-style high-isolation aluminium doors & windows. Engineered for absolute durability and zero-compromise aesthetics.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <button 
                    onClick={() => {
                      const el = document.getElementById('departments-section');
                      el?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-black uppercase tracking-wider rounded transition-all shadow-lg shadow-amber-500/10 flex items-center gap-2"
                  >
                    Browse Departments <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleOpenInquiry('General Consult', 'Home Page')}
                    className="px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-slate-200 border border-white/10 hover:border-amber-400/50 text-xs font-bold uppercase tracking-wider rounded transition-all"
                  >
                    Book Site Consultation
                  </button>
                </div>
              </div>
            </div>

            {/* PRODUCT DEPARTMENTS SECTION */}
            <div id="departments-section" className="space-y-6 scroll-mt-24">

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Kitchen Panel */}
                <div className="bg-zinc-950 rounded-lg border border-white/10 overflow-hidden flex flex-col justify-between hover:border-amber-400/30 transition-all shadow-xl group">
                  <div>
                    <div className="relative h-52 overflow-hidden bg-zinc-900">
                      <img 
                        src={modernKitchenBg} 
                        alt="Modular Kitchen Wire and PREMIUM Basket Systems" 
                        className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                      <span className="absolute bottom-4 left-4 px-2.5 py-1 bg-amber-500 text-black text-[10px] font-black uppercase tracking-wider rounded">
                        Modular Kitchen
                      </span>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">1. Modular Kitchen Systems</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Incredible kitchen organizers, heavy-duty classic wire baskets, advanced EPDM-sealed PREMIUM drawers, slide-out Magic Corners, inotech tandem boxes, soft-close hinges, silent BLDC chimneys, and build-in brass hobs.
                      </p>
                      <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded text-[11px] text-amber-300">
                        ⭐ Special: Up to 60% discount on MRP catalog!
                      </div>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <button 
                      onClick={() => { setActiveTab('kitchen'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="w-full py-2.5 bg-zinc-900 hover:bg-amber-500 hover:text-black border border-white/5 hover:border-amber-400 text-xs font-bold uppercase tracking-widest rounded transition-all"
                    >
                      Enter Kitchen Catalog
                    </button>
                  </div>
                </div>

                {/* Wardrobe Hardware Panel */}
                <div className="bg-zinc-950 rounded-lg border border-white/10 overflow-hidden flex flex-col justify-between hover:border-amber-400/30 transition-all shadow-xl group">
                  <div>
                    <div className="relative h-52 overflow-hidden bg-zinc-900">
                      <img 
                        src={luxuryWardrobeBg} 
                        alt="Premium Closet Wardrobe and Architectural Fittings" 
                        className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                      <span className="absolute bottom-4 left-4 px-2.5 py-1 bg-amber-500 text-black text-[10px] font-black uppercase tracking-wider rounded">
                        Wardrobe Hardware
                      </span>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">2. Wardrobe & Architectural Fittings</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Elite cabinet hinges (0/8/15 crank hydraulic systems), smooth full-extension telescopic channels, designer profile handles, sliding wardrobe tracks, curtain wave-fold rail gliders, and premium security mortise locksets.
                      </p>
                      <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded text-[11px] text-amber-300">
                        ⭐ Special: Flat 50%-60% Off MRP on bulk builder packets!
                      </div>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <button 
                      onClick={() => { setActiveTab('wardrobe'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="w-full py-2.5 bg-zinc-900 hover:bg-amber-500 hover:text-black border border-white/5 hover:border-amber-400 text-xs font-bold uppercase tracking-widest rounded transition-all"
                    >
                      Enter Wardrobe Catalog
                    </button>
                  </div>
                </div>

                {/* Aluminium Systems Panel */}
                <div className="bg-zinc-950 rounded-lg border border-white/10 overflow-hidden flex flex-col justify-between hover:border-amber-400/30 transition-all shadow-xl group">
                  <div>
                    <div className="relative h-52 overflow-hidden bg-zinc-900">
                      <img 
                        src={aluminiumViewBg} 
                        alt="Bespoke Aluminium sliding door and windows" 
                        className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                      <span className="absolute bottom-4 left-4 px-2.5 py-1 bg-amber-500 text-black text-[10px] font-black uppercase tracking-wider rounded">
                        Aluminium Systems
                      </span>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-400 transition-colors">3. Custom Aluminium Systems</h3>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        European style, thermal-break aluminium profiles designed for extreme heat and cold isolation. Double compression safety glass units (DGU) blocking up to -45dB city traffic noise. Flush minimalist contemporary luxury.
                      </p>
                      <div className="bg-amber-500/5 border border-amber-500/10 p-3 rounded text-[11px] text-amber-300">
                        ⭐ Special: Full site measurement & consultation.
                      </div>
                    </div>
                  </div>
                  <div className="p-6 pt-0">
                    <button 
                      onClick={() => { setActiveTab('aluminium'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                      className="w-full py-2.5 bg-zinc-900 hover:bg-amber-500 hover:text-black border border-white/5 hover:border-amber-400 text-xs font-bold uppercase tracking-widest rounded transition-all"
                    >
                      Enter Aluminium Catalog
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* DIRECT TO CONSUMER AND BUILDER BENEFITS */}
            <div className="bg-zinc-950 p-8 rounded-lg border border-white/10 space-y-8">
              <div className="text-center max-w-xl mx-auto space-y-2">
                <span className="text-[10px] text-amber-500 font-bold uppercase tracking-[0.25em]">OUR COMMITMENT</span>
                <h3 className="text-xl md:text-2xl font-serif text-white">Why Architectural Professionals Trust Us</h3>
                <p className="text-xs text-slate-400">We bypass traditional retail markup chains to deliver unmatched material values directly to site blueprints.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-zinc-900 p-5 rounded border border-white/5 space-y-3">
                  <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg w-fit">
                    <Percent className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">Wholesale Discounts on MRP</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    By operating as a direct wholesale distributor, Guideline Traders passes down up to 50% to 60% savings on standard retail maximum retail price (MRP). No public price labels mean developers can specify premium fits within lean budgets.
                  </p>
                </div>

                <div className="bg-zinc-900 p-5 rounded border border-white/5 space-y-3">
                  <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg w-fit">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">High Durability & Certified Metals</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    We use exclusively SS304 grade stainless steels and certified T6 virgin aluminium extrusion billets. No low-density cast alloys or scrap-recycle metals. Guaranteed to withstand high coastal humidity and heavy tropical cycles.
                  </p>
                </div>

                <div className="bg-zinc-900 p-5 rounded border border-white/5 space-y-3">
                  <div className="p-2 bg-amber-500/10 text-amber-400 rounded-lg w-fit">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-bold text-white">On-Site Measurement & Sampling</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Don't guess dimensions. Let our technical representatives deploy straight to your villa or commercial project with physical catalogs, metal extrusion cross-section cuts, and sliding profile samples to map the precise fits.
                  </p>
                </div>
              </div>
            </div>

            {/* TESTIMONIALS SECTION */}
            <div className="space-y-6">
              <div className="border-b border-white/10 pb-4">
                <span className="text-xs text-amber-500 font-bold uppercase tracking-widest font-mono">PARTNER STORIES</span>
                <h2 className="text-xl md:text-2xl font-light text-white uppercase tracking-wider mt-1">Completed Project Stories</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-zinc-900 p-6 rounded border border-white/5 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    "Guideline Traders supplied the complete modular wardrobe hardware packet and architectural hinges for our 12-unit luxury apartment building. The 50% wholesale discount on MRP allowed us to stay within budget while giving our residents premium, soft-closing, luxury-grade fittings. Highly recommended wholesale partners!"
                  </p>
                  <div>
                    <h5 className="text-xs font-bold text-white">A. K. Mehta</h5>
                    <p className="text-[10px] text-amber-400 uppercase tracking-widest font-mono">Lead Architect, Mehta & Partners</p>
                  </div>
                </div>

                <div className="bg-zinc-900 p-6 rounded border border-white/5 flex flex-col justify-between space-y-4">
                  <p className="text-xs text-slate-300 italic leading-relaxed">
                    "We custom-ordered our soundproofing double-glazed aluminium sliding windows and doors for our family villa. Guideline Traders dispatched a technical assistant to our site to inspect rough openings and take precise measurements. The PVDF anodized finish is breathtaking, and traffic noise has dropped to near absolute zero!"
                  </p>
                  <div>
                    <h5 className="text-xs font-bold text-white">Rohan Deshmukh</h5>
                    <p className="text-[10px] text-amber-400 uppercase tracking-widest font-mono">Villa Owner, Pune</p>
                  </div>
                </div>
              </div>
            </div>

            {/* QUICK CTA BLOCK */}
            <div className="bg-gradient-to-r from-zinc-950 via-[#0d0d0d] to-black rounded-lg border border-amber-500/20 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h4 className="text-lg font-bold text-white">Ready to Elevate Your Spaces?</h4>
                <p className="text-xs text-slate-400 max-w-xl">
                  Connect with a Guideline Traders consultant to receive our detailed architectural hardware catalogs, custom price quotes, and bulk builder packets.
                </p>
              </div>
              <button 
                onClick={() => handleOpenInquiry('Home CTA Request', 'Home Portal')}
                className="px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all shadow-md shrink-0"
              >
                Get Wholesale Quote
              </button>
            </div>
          </div>
        )}

        {/* 1. MODULAR KITCHEN HARDWARE TAB */}
        {activeTab === 'kitchen' && (
          <div className="space-y-12 animate-fadeIn">
            {/* Immersive Background Banner */}
            <div className="relative rounded-lg overflow-hidden border border-white/10 h-[380px] flex flex-col justify-end p-8 md:p-12 shadow-2xl">
              <img 
                src={modernKitchenBg} 
                alt="Luxury Modular Kitchen Background" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.45] transition-transform duration-700 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
              <div className="relative z-10 max-w-3xl space-y-3">
                <span className="text-[11px] text-amber-400 font-bold uppercase tracking-[0.25em] font-mono bg-amber-500/10 px-2.5 py-1 rounded w-fit border border-amber-500/20">
                  COLLECTION 01 • PREMIUM KITCHEN SYSTEMS
                </span>
                <h2 className="text-3xl md:text-5xl font-light text-white uppercase tracking-wide font-serif leading-tight">
                  Sleek <span className="text-amber-400 font-medium">Modular Kitchen</span> Environments
                </h2>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-xl">
                  Engineered with premium hardware, certified materials, and absolute precision. Maximize your workspace volume with smooth slide dampers, heavy-duty organizer baskets, and high-efficiency smart appliances.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => handleOpenInquiry('Modular Kitchen Full System', 'Modular Kitchen')}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-widest rounded transition-all flex items-center gap-2"
                  >
                    Inquire Complete Layout <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* INTERACTIVE BASKETS HIGHLIGHT */}
            <div className="bg-zinc-950 p-6 md:p-8 rounded-lg border border-white/10 relative overflow-hidden shadow-xl">
              <div className="absolute top-0 right-0 bg-amber-500 text-black text-[10px] font-black uppercase tracking-wider px-4 py-1 rounded-bl">
                Interactive Customizer Available
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <h3 className="text-lg text-white font-medium">Kitchen Organizers & Baskets</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Choose between our ultra-durable classic <strong>Wire Baskets</strong> or our modern high-density composite <strong>PREMIUM Drawer Baskets</strong>. Click either configuration to choose basket style, dimensions, and quantities for your project layout.
                  </p>
                  <div className="bg-amber-500/5 border border-amber-500/20 p-4 rounded text-xs text-amber-300">
                    💡 <strong>Smart Estimate:</strong> Wire baskets provide extreme aeration while PREMIUM basket systems give a flush, dust-proof premium European layout.
                  </div>
                  <div className="text-sm text-amber-500 uppercase font-black tracking-tight pt-2">
                    📢 Up to 50% to 60% discount on MRP
                  </div>
                </div>

                <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Wire Basket Card */}
                  <div className="bg-zinc-900 rounded border border-white/5 hover:border-amber-400/50 transition-all flex flex-col justify-between overflow-hidden group">
                    <div className="relative h-32 w-full bg-zinc-950 overflow-hidden">
                      <img 
                        src="https://images.unsplash.com/photo-1588854337236-6889d631faa8?auto=format&fit=crop&w=600&q=80" 
                        alt="Classic Wire Basket System" 
                        className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded">
                            <Grid className="w-4 h-4" />
                          </span>
                          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Premium Steel</span>
                        </div>
                        <h4 className="text-base font-bold text-white mt-3">1. Wire Basket System</h4>
                        <p className="text-xs text-slate-400 mt-1.5">
                          Rust-resistant high-gauge stainless steel wire baskets. Perfect for high load ventilation.
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-2 border-t border-white/5">
                        <span className="text-[10px] text-amber-500 font-bold tracking-tight">UP TO 60% OFF</span>
                        <button 
                          onClick={() => handleOpenBasketCustomizer('Wire')}
                          className="px-3.5 py-1.5 bg-amber-500 text-black text-xs font-bold rounded hover:bg-amber-400 transition-all flex items-center gap-1"
                        >
                          Customize & Order
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* PREMIUM Basket Card */}
                  <div className="bg-zinc-900 rounded border border-white/5 hover:border-amber-400/50 transition-all flex flex-col justify-between overflow-hidden group">
                    <div className="relative h-32 w-full bg-zinc-950 overflow-hidden">
                      <img 
                        src={kitchenBasketImg} 
                        alt="Premium PREMIUM Basket System" 
                        className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded">
                            <Layers className="w-4 h-4" />
                          </span>
                          <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Premium Acrylic-Plate</span>
                        </div>
                        <h4 className="text-base font-bold text-white mt-3">2. PREMIUM Basket System</h4>
                        <p className="text-xs text-slate-400 mt-1.5">
                          Solid bottom sheeted, sleek side rails. Elite look with integrated noise-reduction base.
                        </p>
                      </div>
                      <div className="flex justify-between items-center mt-4 pt-2 border-t border-white/5">
                        <span className="text-[10px] text-amber-500 font-bold tracking-tight">UP TO 60% OFF</span>
                        <button 
                          onClick={() => handleOpenBasketCustomizer('PREMIUM')}
                          className="px-3.5 py-1.5 bg-amber-500 text-black text-xs font-bold rounded hover:bg-amber-400 transition-all flex items-center gap-1"
                        >
                          Customize & Order
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* CORE HARDWARE GRID */}
            <div className="space-y-6">
              <h3 className="text-lg text-white font-serif uppercase tracking-wider border-l-2 border-amber-500 pl-3">
                Premium Storage & Hardware
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                
                {/* Magic Corner & Lemans Corner */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between relative group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-center gap-2">
                      <h4 className="text-sm font-bold text-white uppercase tracking-wide">Corner Storage Systems</h4>
                      <div className="flex bg-black/40 p-0.5 rounded border border-white/5 shrink-0">
                        <button
                          onClick={() => setCornerType('magic')}
                          className={`px-2 py-1 text-[9px] font-bold rounded transition-all ${
                            cornerType === 'magic'
                              ? 'bg-amber-500 text-black shadow'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Magic Corner
                        </button>
                        <button
                          onClick={() => setCornerType('lemans')}
                          className={`px-2 py-1 text-[9px] font-bold rounded transition-all ${
                            cornerType === 'lemans'
                              ? 'bg-amber-500 text-black shadow'
                              : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          Lemans S-Corner
                        </button>
                      </div>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={cornerType === 'magic' ? magicCornerImg : lemansCornerImg} 
                        alt={cornerType === 'magic' ? "Premium Magic Corner System" : "Premium Lemans S-Corner System"} 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {cornerType === 'magic' ? (
                      <div>
                        <h5 className="text-sm font-semibold text-amber-400">1. Magic Corner System</h5>
                        <p className="text-xs text-slate-400 mt-1">
                          Maximize blind corner cabinet spaces with double action shelving storage. Slides out and swings seamlessly with soft-close dynamics.
                        </p>
                        <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                          <li>• Finish: Grey Anthracite Slate</li>
                          <li>• Left/Right hand side opening models</li>
                          <li>• Maximum utility for modular layouts</li>
                        </ul>
                      </div>
                    ) : (
                      <div>
                        <h5 className="text-sm font-semibold text-amber-400">2. Lemans S-Corner System</h5>
                        <p className="text-xs text-slate-400 mt-1">
                          Premium kidney-shaped/S-shaped swing-out trays. Glides completely out of the cabinet independently with soft close technology.
                        </p>
                        <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                          <li>• Design: Organic non-slip white/grey trays</li>
                          <li>• Independent tray movement</li>
                          <li>• High weight capacity: 25kg per tray</li>
                        </ul>
                      </div>
                    )}
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry(cornerType === 'magic' ? 'Magic Corner System' : 'Lemans S-Corner System', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Dish Rack */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group">
                  <div className="space-y-4">
                    <h4 className="text-base font-bold text-white uppercase tracking-wide">Dish Rack Organizer</h4>
                    
                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={dishRackImg} 
                        alt="Premium Dual-Tier Dish Rack System" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Premium overhead or counter stainless steel dish organizers with custom-slotted plate spacers and a removable water collection drip tray.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                        <li>• Heavy rustproof SS304 grade steel</li>
                        <li>• Custom cabinet widths supported</li>
                        <li>• Includes hygienic drip collection tray</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Dish Rack Organizer', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Under Sink Dustbin */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">Under-Sink Waste System</h4>
                    <p className="text-xs text-slate-400 mt-2">
                      Sleek door-mounted and drawer-out auto-closing waste management dustbins. Keeps odor isolated and kitchen hygiene absolute.
                    </p>
                    <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                      <li>• Capacity options: 15L to 24L</li>
                      <li>• Automount link with kitchen door hinges</li>
                      <li>• Durable grade ABS materials</li>
                    </ul>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Under-Sink Waste System', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Rolling Shutter */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group">
                  <div className="space-y-4">
                    <h4 className="text-base font-bold text-white uppercase tracking-wide">Appliance Rolling Shutter</h4>
                    
                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={rollingShutterImg} 
                        alt="Premium Appliance Rolling Shutter" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Sleek vertical rolling shutter garage cabinets for storing expensive appliances. Available in translucent glass and metallic aluminium finishes.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                        <li>• Material: Frosted Glass / Black Aluminium</li>
                        <li>• Quiet spring-assisted roll-up dynamics</li>
                        <li>• Pre-built box ready for immediate insertion</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Appliance Rolling Shutter', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Premium Pantry */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group">
                  <div className="space-y-4">
                    <h4 className="text-base font-bold text-white uppercase tracking-wide">Premium Pantry Pull-Out</h4>
                    
                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={pantryPulloutImg} 
                        alt="Premium Pantry Pull-Out Unit" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Multi-tier larder pull-out system. Door movement pulls out internal baskets forward, giving visual and physical access to all dry groceries.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                        <li>• Layers: 6-Tier Dual Action unit</li>
                        <li>• Weight capacity: 80kg load distribution</li>
                        <li>• Premium carbon soft-glide tracks</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Premium Pantry Pull-Out', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Tandem Box (Inotech) */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-bold text-white uppercase tracking-wide">Tandem Box (Inotech Type)</h4>
                      <span className="px-2 py-0.5 bg-amber-500/10 text-amber-300 text-[9px] font-bold tracking-widest uppercase border border-amber-500/20 rounded">TOP SELLER</span>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={tandemBoxImg} 
                        alt="Premium Tandem Box Drawer System" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Double-walled steel-sided slides for soft close, zero noise kitchen drawer configurations. German-inspired hardware.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                        <li>• Soft close hydraulic damper technology</li>
                        <li>• High load profile: 35kg to 50kg capacity</li>
                        <li>• Sleek metallic graphite side panels</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Tandem Box (Inotech Type)', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Handle Profiles */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">G-Profile & J-Profile Handles</h4>
                    <p className="text-xs text-slate-400 mt-2">
                      Seamless handle-less kitchen drawer aesthetics. High-precision aluminium extruded G and J profile channels installed flush into shutters.
                    </p>
                    <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                      <li>• G-PROFILE and J-PROFILE options</li>
                      <li>• Shades: Rose Gold, Brushed Black, Silver, Gold</li>
                      <li>• Supplied in standard lengths of 3 meters</li>
                    </ul>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('G-Profile and J-Profile Handles', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Sinks */}
                <div className="bg-zinc-900/60 p-5 rounded border border-white/5 hover:border-white/10 transition-all flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <h4 className="text-base font-bold text-white uppercase tracking-wide">High Quality Imported Sinks</h4>
                      <span className="px-2 py-0.5 bg-slate-800 text-slate-300 text-[9px] font-bold tracking-widest uppercase rounded">IMPORTED</span>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={waterfallSinkImg} 
                        alt="High Quality Imported Waterfall Sink" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Luxurious hand-fabricated composite quartz and heavy SS304 grade sound-insulated kitchen sinks. Features modern waterfall layouts with integrated accessories.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-400 space-y-1">
                        <li>• Styles: Multi-functional waterfall sink, quartz single/double bowl</li>
                        <li>• Complete with sliding wooden board, rinsers & colanders</li>
                        <li>• Condensation dampening and noise isolation padding</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                    <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('High Quality Imported Sinks', 'Modular Kitchen')}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* HIGH END APPLIANCES CHIMNEYS & HOBS */}
            <div className="space-y-6 pt-6">
              <h3 className="text-lg text-white font-serif uppercase tracking-wider border-l-2 border-amber-500 pl-3">
                Premium Kitchen Appliances
              </h3>

              {/* Chimneys section */}
              <div className="space-y-4">
                <div className="p-4 bg-zinc-950 border border-white/10 rounded-lg flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-amber-400 tracking-wider uppercase">Auto-Clean & BLDC Silent Chimney Range</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Energy efficient, automated thermal auto-clean, and silent brushless DC motors.</p>
                  </div>
                  <span className="text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded">
                    Flat 60% Off MRP
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Pyramid Shape Chimney */}
                  <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-amber-400">
                        <Wind className="w-5 h-5" />
                        <h5 className="font-bold text-white text-sm">1. Pyramid Shape Chimney</h5>
                      </div>

                      <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={pyramidChimneyImg} 
                          alt="Pyramid Shape Auto-Clean Chimney" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Classic heavy-duty triangular profile designed for maximum durability. Perfect balance of traditional layout with modern power.
                        </p>
                        <ul className="mt-4 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                          <li>• Suction Power: <strong className="text-white">1200 - 1500 m³/hr</strong></li>
                          <li>• Thermal Auto-Clean: <strong className="text-white">Yes, Zero-Maintenance</strong></li>
                          <li>• Available Widths: <strong className="text-white">60cm & 90cm</strong></li>
                          <li>• Options: <strong className="text-white">BLDC Motor, Motion Sensor, Touch, & Voice Control</strong></li>
                          <li>• Build: <strong className="text-white">Power-Saving, Sleek & Luxurious Finish</strong></li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Pyramid Shape Auto-Clean Chimney (60cm/90cm)', 'Modular Kitchen Appliances')}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>

                  {/* Curved Glass Shape Chimney */}
                  <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Sliders className="w-5 h-5 text-amber-400" />
                        <h5 className="font-bold text-white text-sm">2. Curved Glass Chimney</h5>
                      </div>

                      <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={curvedGlassChimneyImg} 
                          alt="Curved Glass Shape Auto-Clean Chimney" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Aesthetic glass arch hood providing an ultra-premium visual presence. Captures lateral smoke with absolute ease.
                        </p>
                        <ul className="mt-4 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                          <li>• Suction Power: <strong className="text-white">1300 - 1600 m³/hr</strong></li>
                          <li>• Thermal Auto-Clean: <strong className="text-white">Yes, Zero-Maintenance</strong></li>
                          <li>• Available Widths: <strong className="text-white">60cm & 90cm</strong></li>
                          <li>• Options: <strong className="text-white">BLDC Motor, Motion Sensor, Touch, & Voice Control</strong></li>
                          <li>• Build: <strong className="text-white">Power-Saving, Sleek & Luxurious Finish</strong></li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Curved Glass Shape Auto-Clean Chimney (60cm/90cm)', 'Modular Kitchen Appliances')}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>

                  {/* Box / T-Shape Chimney */}
                  <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Maximize className="w-5 h-5 text-amber-400" />
                        <h5 className="font-bold text-white text-sm">3. Box (T-Shape) Chimney</h5>
                      </div>

                      <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={boxTshapeChimneyImg} 
                          alt="Box T-Shape Auto-Clean Chimney" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Sleek flat horizontal box layout representing the peak of high-end modular kitchen aesthetics and minimalism.
                        </p>
                        <ul className="mt-4 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                          <li>• Suction Power: <strong className="text-white">1350 - 1650 m³/hr</strong></li>
                          <li>• Thermal Auto-Clean: <strong className="text-white">Yes, Zero-Maintenance</strong></li>
                          <li>• Available Widths: <strong className="text-white">60cm & 90cm</strong></li>
                          <li>• Options: <strong className="text-white">BLDC Motor, Motion Sensor, Touch, & Voice Control</strong></li>
                          <li>• Build: <strong className="text-white">Power-Saving, Sleek & Luxurious Finish</strong></li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Box T-Shape Auto-Clean Chimney (60cm/90cm)', 'Modular Kitchen Appliances')}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hobs & Cooktops Section */}
              <div className="space-y-4 pt-6">
                <div className="p-4 bg-zinc-950 border border-white/10 rounded-lg flex items-center justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-amber-400 tracking-wider uppercase">Premium Kitchen Hobs & Cooktops</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Heavy forged brass burners custom engineered for high-flame cooking output.</p>
                  </div>
                  <span className="text-xs font-bold text-amber-500 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded">
                    50% to 60% Off MRP
                  </span>
                </div>
 
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Built-In 3-Burner Hob */}
                  <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-amber-400">
                        <Flame className="w-5 h-5 animate-pulse" />
                        <h5 className="font-bold text-white text-sm">1. Built-In 3-Burner Hob</h5>
                      </div>

                      <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={builtinHob3bImg} 
                          alt="Premium Built-In 3 Burner Hob" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Sleek integrated design that mounts flush inside your countertop. Beautiful look with heavy duty cast iron pan support.
                        </p>
                        <ul className="mt-4 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                          <li>• Configuration: <strong className="text-white">Flush-Fit Built-In Counter Hob</strong></li>
                          <li>• Burners: <strong className="text-white">3 Heavy Forged Brass Burners</strong></li>
                          <li>• Ignition: <strong className="text-white">Battery-powered Auto Ignition</strong></li>
                          <li>• Glass top: <strong className="text-white">8mm Toughened Beveled Glass</strong></li>
                          <li>• Safety: Built-in flame failure device option</li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Built-In 3-Burner Counter Hob', 'Modular Kitchen Appliances')}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
 
                  {/* Built-In 4-Burner Hob */}
                  <div className="bg-zinc-900 border border-amber-500/30 p-5 rounded relative flex flex-col justify-between group">
                    <div className="absolute top-3 right-3 bg-amber-500 text-black text-[9px] font-black uppercase px-2 py-0.5 rounded z-10">
                      ELITE CHOICE
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-amber-400">
                        <Flame className="w-5 h-5" />
                        <h5 className="font-bold text-white text-sm">2. Built-In 4-Burner Hob</h5>
                      </div>

                      <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={builtinHob4bImg} 
                          alt="Premium Built-In 4 Burner Hob" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Ultimate spacious cooking platform. Integrated flawlessly in-counter to handle multiple high-flame operations.
                        </p>
                        <ul className="mt-4 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                          <li>• Configuration: <strong className="text-white">In-Counter Recessed Built-In</strong></li>
                          <li>• Burners: <strong className="text-white">4 Double-Ring Brass Burners</strong></li>
                          <li>• Knobs: <strong className="text-white">Premium Zinc Alloy Heat-Resistant</strong></li>
                          <li>• Surface: <strong className="text-white">Shatterproof Toughened Glass with Gold Trim</strong></li>
                          <li>• Support: Full-width heavy cast-iron pan support</li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Built-In 4-Burner Counter Hob', 'Modular Kitchen Appliances')}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
 
                  {/* Tabletop Cooktop Series */}
                  <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-slate-400">
                        <Flame className="w-5 h-5 text-amber-400" />
                        <h5 className="font-bold text-white text-sm">3. Countertop Cooktop</h5>
                      </div>

                      <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={tabletopCooktopImg} 
                          alt="Free-standing Countertop Cooktop" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          Classic, reliable cooktop that remains directly on top of your counter. Heavy structural metal frame, portable and sturdy.
                        </p>
                        <ul className="mt-4 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                          <li>• Configuration: <strong className="text-white">Free-Standing Tabletop Cooktop</strong></li>
                          <li>• Burner Options: <strong className="text-white">2 Burner & 3 Burner Models</strong></li>
                          <li>• Materials: <strong className="text-white">Sleek Steel Frame + Toughened Glass Top</strong></li>
                          <li>• Knobs: High durability ergonomic designer knobs</li>
                          <li>• Support: High-stability spill trays with heavy pan support</li>
                        </ul>
                      </div>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                      <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Free-Standing Tabletop Cooktop (2/3 Burner)', 'Modular Kitchen Appliances')}
                        className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* 2. WARDROBE & CABINET HARDWARE TAB */}
        {activeTab === 'wardrobe' && (
          <div className="space-y-12 animate-fadeIn">
            {/* Immersive Background Banner */}
            <div className="relative rounded-lg overflow-hidden border border-white/10 h-[380px] flex flex-col justify-end p-8 md:p-12 shadow-2xl">
              <img 
                src={luxuryWardrobeBg} 
                alt="Luxury Wardrobe Closets" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.4] transition-transform duration-700 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />
              <div className="relative z-10 max-w-3xl space-y-3">
                <span className="text-[11px] text-amber-400 font-bold uppercase tracking-[0.25em] font-mono bg-amber-500/10 px-2.5 py-1 rounded w-fit border border-amber-500/20">
                  COLLECTION 02 • LUXURY WARDROBE SYSTEMS
                </span>
                <h2 className="text-3xl md:text-5xl font-light text-white uppercase tracking-wide font-serif leading-tight">
                  Modern <span className="text-amber-400 font-medium">Cabinet & Wardrobe</span> Hardware
                </h2>
                <p className="text-xs md:text-sm text-slate-300 leading-relaxed max-w-xl">
                  Transform bedroom storage with smooth double-spring hydraulic soft-close hinges, heavy-duty soft-close telescopic channels, slim profile handles, and premium locksets designed for years of flawless cycles.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => handleOpenInquiry('Complete Home Wardrobe Hardware Pack', 'Wardrobe Hardware')}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-widest rounded transition-all flex items-center gap-2"
                  >
                    Inquire Complete Package <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* HIGH-GRADE CABINET HINGES SECTION */}
            <div className="space-y-6">
              <h3 className="text-lg text-white font-serif uppercase tracking-wider border-l-2 border-amber-500 pl-3">
                1. Professional Grade Hinges
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Normal Hinges */}
                <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group hover:border-amber-400/50 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Layers className="w-5 h-5" />
                      <h4 className="text-base font-bold text-white">Classic Butt & Cabinet Hinges</h4>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={premiumButtHingesImg} 
                        alt="Premium Butt & Cabinet Hinges" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-amber-300 font-bold tracking-wide uppercase">
                        Heavy Duty Architectural Fittings
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        Precision classic hinges, heavy-duty door butt hinges, and cupboard cabinet hinges. Crafted for smooth silent operation and absolute load-bearing capacity.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                        <li>• Materials: <strong className="text-white">Cold-Rolled Steel, Solid Brass & Zinc</strong></li>
                        <li>• Finishes: <strong className="text-white">Matte Black, Antique Brass, Satin Chrome</strong></li>
                        <li>• Durability: <strong className="text-white">Tested up to 100,000 opening cycles</strong></li>
                        <li>• Operation: Ball-bearing ultra-smooth frictionless movement</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Premium Butt & Classic Cabinet Hinges', 'Hinges')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Hydraulic Hinges */}
                <div className="bg-zinc-900 border border-amber-500/30 p-5 rounded flex flex-col justify-between relative group hover:border-amber-400/50 transition-all">
                  <div className="absolute top-3 right-3 bg-amber-500 text-black text-[8px] font-black uppercase px-2 py-0.5 rounded z-10">
                    SOFT-CLOSE
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Cpu className="w-5 h-5 animate-pulse" />
                      <h4 className="text-base font-bold text-white">Hydraulic Soft-Close Hinges</h4>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={hydraulicSoftCloseHingesImg} 
                        alt="Premium Hydraulic Soft-Close Hinges" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Quiet-shut, heavy-duty soft-close hydraulic damper hinges. Automatically dampens movement at the closing curve to protect cabinetry and prevent slamming.
                      </p>
                      
                      <div className="grid grid-cols-3 gap-2 mt-4 bg-black/40 p-2.5 rounded text-[10px] text-slate-300">
                        <div>
                          <strong className="text-amber-400 block mb-0.5">0 Crank</strong>
                          <p className="text-slate-400 leading-tight">Full overlay doors.</p>
                        </div>
                        <div>
                          <strong className="text-amber-400 block mb-0.5">8 Crank</strong>
                          <p className="text-slate-400 leading-tight">Half overlay doors.</p>
                        </div>
                        <div>
                          <strong className="text-amber-400 block mb-0.5">15 Crank</strong>
                          <p className="text-slate-400 leading-tight">Inset doors.</p>
                        </div>
                      </div>

                      <ul className="mt-3 text-[11px] text-slate-300 space-y-1 bg-zinc-950/40 p-3 rounded border border-white/5">
                        <li>• Integrated micro-liquid cylinder piston</li>
                        <li>• Tool-free clip-on quick-release mounting module</li>
                        <li>• 3D adjustment for perfect door alignment</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Hydraulic Soft-Close Hinges (0/8/15 Cranks)', 'Hinges')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Telescopic Channels */}
                <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group hover:border-amber-400/50 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Sliders className="w-5 h-5" />
                      <h4 className="text-base font-bold text-white">Soft-Close Telescopic Channels</h4>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10 p-3 flex gap-4 select-none">
                      {/* Grid background pattern */}
                      <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:12px_12px] opacity-60 pointer-events-none" />
                      
                      {/* Left: Interactive Isometric White Cabinet Drawer */}
                      <div className="relative w-[45%] h-full flex items-center justify-center border-r border-white/5 pr-2 group/drawer">
                        <div className="relative w-28 h-24 transition-transform duration-500 group-hover/drawer:translate-x-2">
                          {/* Outer Cabinet Frame (Dotted lines/wireframe) */}
                          <div className="absolute inset-0 border border-dashed border-white/20 rounded bg-zinc-900/40" />
                          
                          {/* Inner Drawer (Slides forward on hover) */}
                          <div className="absolute top-2 left-2 w-24 h-20 bg-zinc-100 rounded border border-white shadow-xl transition-all duration-500 transform group-hover/drawer:translate-x-4 group-hover/drawer:-translate-y-1 flex flex-col justify-between p-1.5 overflow-hidden">
                            <div className="w-full h-1 bg-amber-400 rounded-full opacity-60" />
                            {/* Paper Files Inside Drawer (suspension files matching image style) */}
                            <div className="flex gap-0.5 items-end justify-center h-8 mb-2">
                              <div className="w-1 bg-amber-500 h-6 rounded-t-sm" />
                              <div className="w-1 bg-slate-400 h-5 rounded-t-sm" />
                              <div className="w-1 bg-slate-300 h-7 rounded-t-sm" />
                              <div className="w-1 bg-amber-600 h-4 rounded-t-sm" />
                              <div className="w-1 bg-slate-400 h-6 rounded-t-sm" />
                              <div className="w-1 bg-amber-500 h-5 rounded-t-sm" />
                            </div>
                            <div className="w-12 h-2 mx-auto bg-zinc-300 rounded-sm" /> {/* drawer pull handle */}
                          </div>

                          {/* Black Slide Rail on the cabinet wall */}
                          <div className="absolute top-[52px] left-0 w-24 h-2 bg-zinc-800 border-y border-zinc-700/50 rounded-sm flex items-center justify-end">
                            {/* Extension member */}
                            <div className="w-16 h-1 bg-zinc-400 rounded-sm transition-all duration-500 transform origin-left group-hover/drawer:translate-x-4" />
                          </div>
                        </div>
                        <span className="absolute bottom-1 left-2 text-[8px] font-mono text-slate-500 tracking-wider">INSTALLATION VIEW</span>
                      </div>

                      {/* Right: Technical detail of the Heavy-Duty Slide */}
                      <div className="relative flex-1 h-full flex flex-col justify-between pl-1">
                        {/* The Telescopic Slide */}
                        <div className="space-y-2 mt-2">
                          <div className="h-6 w-full bg-zinc-900 border border-zinc-800 rounded px-1.5 flex items-center gap-1.5 relative group-hover:bg-zinc-800 transition-colors">
                            {/* Outer Channel (Matte Black) */}
                            <div className="w-full h-2.5 bg-zinc-950 border border-zinc-800 rounded-sm flex items-center p-0.5 relative overflow-hidden">
                              {/* Intermediary slide member */}
                              <div className="w-4/5 h-1 bg-zinc-600 rounded-sm flex items-center justify-end relative">
                                {/* Inner Slide member (Satin Chrome) */}
                                <div className="w-3/5 h-[2px] bg-zinc-300 rounded-sm transition-all duration-500 transform group-hover:translate-x-3" />
                                {/* Ball bearings */}
                                <div className="absolute left-2 w-1.5 h-1.5 rounded-full bg-zinc-400 border border-zinc-500 flex items-center justify-center text-[4px]" />
                                <div className="absolute left-6 w-1.5 h-1.5 rounded-full bg-zinc-400 border border-zinc-500 flex items-center justify-center text-[4px]" />
                              </div>
                            </div>
                          </div>
                          
                          {/* Detail specifications and little silver screws */}
                          <div className="flex items-center justify-between">
                            {/* Screws representation (matching user image layout) */}
                            <div className="flex gap-1 items-center">
                              {[1, 2, 3, 4].map((i) => (
                                <svg key={i} className="w-3 h-3 text-slate-400" fill="currentColor" viewBox="0 0 16 16">
                                  {/* screw head */}
                                  <circle cx="8" cy="8" r="6" fill="#71717a" stroke="#a1a1aa" strokeWidth="0.5" />
                                  <line x1="5" y1="5" x2="11" y2="11" stroke="#27272a" strokeWidth="1" />
                                  <line x1="11" y1="5" x2="5" y2="11" stroke="#27272a" strokeWidth="1" />
                                </svg>
                              ))}
                              <span className="text-[8px] font-mono text-slate-500 uppercase">FIXINGS</span>
                            </div>
                          </div>
                        </div>

                        {/* Dimensions label overlay */}
                        <div className="bg-zinc-900/80 border border-amber-500/10 px-2 py-1 rounded flex justify-between items-center text-[9px] font-mono text-slate-300">
                          <span>DEPTHS:</span>
                          <span className="text-amber-400 font-bold">8" TO 30"</span>
                        </div>
                      </div>

                      {/* Accent gradient line */}
                      <div className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/20 to-transparent" />
                    </div>

                    <div>
                      <p className="text-xs text-amber-300 font-bold tracking-wide uppercase">
                        High Load-Bearing Drawer Slides
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        Precision-engineered steel ball-bearing drawer slides featuring smooth triple-member extension with premium soft-close shock absorbers.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-3 mt-4 bg-black/40 p-3 rounded text-[11px] text-slate-300">
                        <div>
                          <strong className="text-amber-400 block mb-0.5">Telescopic Slides</strong>
                          <p className="text-slate-400">Ultra-smooth ball-bearings with full-extension design.</p>
                        </div>
                        <div>
                          <strong className="text-amber-400 block mb-0.5">Soft-Close</strong>
                          <p className="text-slate-400">Integrated double-spring hydraulic dampers for quiet shut.</p>
                        </div>
                      </div>

                      <ul className="mt-3 text-[11px] text-slate-300 space-y-1 bg-zinc-950/40 p-3 rounded border border-white/5">
                        <li>• Heavy weight load capacity: up to 45kg</li>
                        <li>• Size range: 8 inches to 30 inches depth</li>
                        <li>• Finish options: Zinc plated, Sleek Matte Black</li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Telescopic & Soft-Close Channels', 'Channels')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* DESIGNER HANDLES & PROFILES */}
            <div className="space-y-6 pt-6">
              <h3 className="text-lg text-white font-serif uppercase tracking-wider border-l-2 border-amber-500 pl-3">
                2. Premium Handles & Profile Finishes
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Visual Feature Card (Left Column) */}
                <div className="lg:col-span-4 relative rounded-lg overflow-hidden border border-white/10 p-6 flex flex-col justify-end h-[390px] lg:h-auto min-h-[300px]">
                  <img 
                    src={premiumHandlesHardware} 
                    alt="Premium Architectural Handles Showcase" 
                    className="absolute inset-0 w-full h-full object-cover brightness-[0.4] transition-transform duration-700 hover:scale-[1.03]"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                  <div className="relative z-10 space-y-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-widest font-mono bg-amber-500/10 px-2 py-0.5 rounded w-fit border border-amber-500/20">
                      STUDIO CATALOGUE
                    </span>
                    <h4 className="text-xl font-bold text-white uppercase tracking-wide">Architectural Accents</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Explore our premium knurled cabinet handles, custom solid brass profile bars, and high-precision mechanical fittings. Precision machined for modern aesthetic continuity.
                    </p>
                  </div>
                </div>

                {/* Categories Grid (Right Column) */}
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Door Handles */}
                  <div className="bg-zinc-900/60 p-5 rounded border border-white/5 flex flex-col justify-between group hover:border-amber-400/50 transition-all">
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">Door Handles Collection</h4>
                      
                      <div className="relative h-32 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={luxuryDoorHandlesImg} 
                          alt="Premium Luxury Door Handles" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        Luxurious high-security pull and mortise handles. Features intricate custom knurled patterns, premium solid brass cylinder bodies, and sleek brushed finishes.
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] text-amber-500 font-bold font-mono">UP TO 60% OFF</span>
                      <button 
                        onClick={() => handleOpenInquiry('Door Handles Collection', 'Handles')}
                        className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>

                  {/* Cupboard Handles */}
                  <div className="bg-zinc-900/60 p-5 rounded border border-white/5 flex flex-col justify-between group hover:border-amber-400/50 transition-all">
                    <div className="space-y-4">
                      <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">Cupboard & Cabinet Handles</h4>
                      
                      <div className="relative h-32 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                        <img 
                          src={premiumCabinetHandlesImg} 
                          alt="Premium Designer Cupboard and Cabinet Handles" 
                          className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed">
                        We offer beautiful hardware for doors, cabinets, and wardrobes. Choose from luxurious cylindrical pulls, knurled T-bar handles, elegant recessed cup profiles, and contemporary square bars.
                      </p>
                    </div>

                    <div className="pt-3 mt-4 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] text-amber-500 font-bold font-mono">UP TO 60% OFF</span>
                      <button 
                        onClick={() => handleOpenInquiry('Cupboard and Cabinet Handles Collection', 'Handles')}
                        className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>

                  {/* Profile Handles */}
                  <div className="bg-zinc-900/60 p-5 rounded border border-white/5 flex flex-col justify-between h-44 group hover:border-amber-500/20 transition-all">
                    <div>
                      <h4 className="text-sm font-bold text-white group-hover:text-amber-400 transition-colors">Profile Handles</h4>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                        Sits seamlessly on the top edge of drawer panels. Available in bespoke lengths and anodized treatments.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[9px] text-amber-500 font-bold font-mono">UP TO 60% OFF</span>
                      <button 
                        onClick={() => handleOpenInquiry('Profile Handles Collection', 'Handles')}
                        className="text-[10px] text-amber-400 hover:text-white underline"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>

                  {/* G Profiles shades */}
                  <div className="bg-zinc-900/60 p-5 rounded border border-amber-500/20 flex flex-col justify-between h-44 group hover:border-amber-500/40 transition-all">
                    <div>
                      <h4 className="text-sm font-bold text-amber-400 group-hover:text-amber-300 transition-colors">G & J Profile Shades</h4>
                      <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">
                        Complete array of extruded shade selections: Gold, Rose Gold, Champagne Bronze, Metallic Silver, Matte Black.
                      </p>
                    </div>
                    <div className="pt-2 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[9px] text-amber-500 font-bold font-mono">UP TO 60% OFF</span>
                      <button 
                        onClick={() => handleOpenInquiry('G & J Aluminium Profile Shades', 'Extruded Profiles')}
                        className="text-[10px] text-amber-400 hover:text-white underline"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ADVANCED SLIDING SYSTEMS & STRUCTURAL HARDWARE */}
            <div className="space-y-6 pt-6">
              <h3 className="text-lg text-white font-serif uppercase tracking-wider border-l-2 border-amber-500 pl-3">
                3. Heavy-Duty Sliding Systems & Latches
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Sliding Door System */}
                <div className="bg-zinc-900 border border-amber-500/30 p-5 rounded relative flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Sliders className="w-5 h-5 animate-pulse" />
                      <h4 className="text-base font-bold text-white">Linked Sliding Wooden Door Rails</h4>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={linkedSlidingDoorRailsImg} 
                        alt="Linked Sliding Wooden Door Rails" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-amber-300 font-bold tracking-wide uppercase">
                        Direct supply from factory
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        Precision-engineered multi-panel synchronized telescopic sliding mechanism. Quality assurance, worry-free after-sales.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                        <li>• System: <strong className="text-white">Linked sliding wooden door rails</strong></li>
                        <li>• Supply: <strong className="text-white">Direct factory bulk wholesale pricing</strong></li>
                        <li>• After-sales: <strong className="text-white">Quality assurance & worry-free replacement</strong></li>
                        <li>• Mechanisms: Heavy-duty silent ball bearing guided runners</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Linked Sliding Wooden Door Rails System', 'Wardrobe Hardware')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Glass Profile & Handle */}
                <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group hover:border-amber-400/50 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Layers className="w-5 h-5" />
                      <h4 className="text-base font-bold text-white">Glass Profile & Handle Systems</h4>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={glassDoorProfileSectionsImg} 
                        alt="Premium Aluminium Glass Door Profiles" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-amber-300 font-bold tracking-wide uppercase">
                        Premium Slim Profiles
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        Super slim micro-aluminium frames for custom glass wardrobe doors. Features integrated vertical full-length side handles.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                        <li>• Design: <strong className="text-white">Slim 20mm visual face borders</strong></li>
                        <li>• Suitability: <strong className="text-white">Extruded structure for 4mm & 5mm glass</strong></li>
                        <li>• Finishes: <strong className="text-white">Elegant anodized brushed dark / gold / black</strong></li>
                        <li>• Construction: Heavy duty robust hollow-chamber extrusion</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Glass Profile and Handle Systems', 'Wardrobe Hardware')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Latch or Door Bolt */}
                <div className="bg-zinc-900 border border-white/5 p-5 rounded relative flex flex-col justify-between group hover:border-amber-400/50 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Lock className="w-5 h-5" />
                      <h4 className="text-base font-bold text-white">Xylo Latches & Tower Bolts</h4>
                    </div>

                    <div className="relative h-44 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={premiumTowerBoltsImg} 
                        alt="Premium cylindrical tower bolts" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-amber-300 font-bold tracking-wide uppercase">
                        Heavy Duty Brass & Zinc
                      </p>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        High-density cylindrical tower bolts and heavy security Xylo latches. Available in multiple luxurious shades.
                      </p>
                      <ul className="mt-3 text-[11px] text-slate-300 space-y-1.5 bg-black/40 p-3 rounded">
                        <li>• Finishes: <strong className="text-white">Rose Gold, Satin Gold, Chrome, Antique, Matte Black</strong></li>
                        <li>• Materials: <strong className="text-white">High-grade Solid Brass & Extruded Zinc</strong></li>
                        <li>• Movement: <strong className="text-white">Anti-rattle ultra-smooth sliding throw</strong></li>
                        <li>• Sizes: Available in standard and custom lengths</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% discount on MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Xylo Latches & Tower Bolts', 'Wardrobe Hardware')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* CURTAIN FITTINGS & SECURITY LOCKS */}
            <div className="space-y-6 pt-6">
              <h3 className="text-lg text-white font-serif uppercase tracking-wider border-l-2 border-amber-500 pl-3">
                4. Curtain Systems & Premium Door Locks
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                
                {/* Curtain Track & Rods */}
                <div className="bg-zinc-900 p-6 rounded border border-white/5 md:col-span-6 flex flex-col justify-between group hover:border-amber-400/50 transition-all">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2 text-amber-400">
                      <Grid className="w-5 h-5" />
                      <h4 className="text-base font-bold text-white">Curtain Tracks, Rails & Rod Support</h4>
                    </div>

                    <div className="relative h-48 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={curtainTrackRailsImg} 
                        alt="Premium Double Curtain Tracks and Rails" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Heavy-duty architectural curtain tracks designed for custom wave-fold drapes and heavy blockout curtains. Complete set with smooth roll glider channels, sleek brackets, and elegant finish finials.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-3 mt-4 bg-black/40 p-3 rounded text-[11px] text-slate-300">
                        <div>
                          <strong className="text-amber-400 block mb-0.5">Curtain Track/Rail</strong>
                          <p className="text-slate-400">Double track channel guide with ultra-smooth roll glider mechanisms for silent operation.</p>
                        </div>
                        <div>
                          <strong className="text-amber-400 block mb-0.5">Rods & Supports</strong>
                          <p className="text-slate-400">Sleek square profiles with beautiful modern brackets and premium end caps.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% Off MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Curtain Rails, Rods & Supports', 'Curtain Fittings')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

                {/* Premium Door Locks */}
                <div className="bg-zinc-900 p-6 rounded border border-amber-500/20 md:col-span-6 flex flex-col justify-between relative group hover:border-amber-400/50 transition-all">
                  <div className="absolute top-4 right-4 text-amber-400">
                    <Lock className="w-5 h-5 animate-pulse" />
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-base font-bold text-white">Premium Door, Cabinet & Cylindrical Locks</h4>
                    
                    <div className="relative h-48 w-full bg-zinc-950 overflow-hidden rounded border border-white/10">
                      <img 
                        src={premiumDoorLocksImg} 
                        alt="Premium Door Locks and Cabinet Locks" 
                        className="w-full h-full object-cover transition-all duration-500 hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/80 via-transparent to-transparent pointer-events-none" />
                    </div>

                    <div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        Complete luxury locking solutions. We carry premium high-security mortise locks for main doors, elegant locks for wardrobes & cabinets, and ultra-smooth cylindrical locks for bedrooms.
                      </p>
                      
                      <div className="grid grid-cols-2 gap-3 mt-4 bg-black/40 p-3 rounded text-[11px] text-slate-300">
                        <div>
                          <strong className="text-amber-400 block mb-0.5">Doors & Cabinets</strong>
                          <p className="text-slate-400">High-density brass handles, lever sets & heavy multi-point locking mortise systems.</p>
                        </div>
                        <div>
                          <strong className="text-amber-400 block mb-0.5">Cylindrical Locks</strong>
                          <p className="text-slate-400">Classic round-profile security knobs & heavy cylinder privacy latch locks.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-3 border-t border-white/5 flex flex-col gap-2">
                    <span className="text-[10px] text-amber-400 font-bold uppercase tracking-wide">Up to 60% Off MRP</span>
                    <button 
                      onClick={() => handleOpenInquiry('Premium Door Cabinet and Cylindrical Locks', 'Security Locks')}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                    >
                      Inquire Now
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* 3. ALUMINIUM SYSTEMS TAB */}
        {activeTab === 'aluminium' && (
          <div className="space-y-12 animate-fadeIn">
            {/* Immersive Background Banner with Sunset View */}
            <div className="relative rounded-lg overflow-hidden border border-white/10 h-[400px] flex flex-col justify-end p-8 md:p-12 shadow-2xl">
              <img 
                src={aluminiumViewBg} 
                alt="Modern Aluminium Systems Sunset View" 
                className="absolute inset-0 w-full h-full object-cover brightness-[0.45] transition-transform duration-700 hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent pointer-events-none" />
              <div className="relative z-10 max-w-3xl space-y-3">
                <span className="text-[11px] text-amber-400 font-bold uppercase tracking-[0.25em] font-mono bg-amber-500/10 px-2.5 py-1 rounded w-fit border border-amber-500/20">
                  COLLECTION 03 • BESPOKE SLIDING SYSTEMS
                </span>
                <h2 className="text-3xl md:text-5xl font-light text-white uppercase tracking-wide font-serif leading-tight">
                  High-Isolation <span className="text-amber-400 font-medium">Aluminium Systems</span>
                </h2>
                <p className="text-xs md:text-sm text-slate-200 leading-relaxed max-w-xl drop-shadow">
                  Custom-engineered slimline profiles offering high acoustic soundproofing up to -45dB and advanced thermal-break insulation. Framing magnificent panoramic vistas with minimalist, European architectural styling.
                </p>
                <div className="flex flex-wrap gap-4 pt-2">
                  <button 
                    onClick={() => { setActiveTab('custom-aluminium'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-widest rounded transition-all flex items-center gap-2"
                  >
                    Enter Architectural Designer <ChevronRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleOpenInquiry('Custom Aluminium System Design', 'Aluminium Systems')}
                    className="px-5 py-2.5 bg-black/60 hover:bg-zinc-900 text-white border border-white/20 text-xs font-bold uppercase tracking-widest rounded transition-all"
                  >
                    Request Free Site Survey
                  </button>
                </div>
              </div>
            </div>

            {/* WESTERN AESTHETICS OVERVIEW */}
            <div className="bg-zinc-950 p-6 md:p-8 rounded-lg border border-white/10 space-y-6">
              <div className="space-y-3">
                <div className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-300 text-[10px] uppercase font-bold tracking-widest rounded-full">
                  Western Architectural Look
                </div>
                <h3 className="text-xl md:text-2xl font-serif text-white leading-snug mt-1">
                  Premium Double compression rubber weather gaskets and certified virgin alloys
                </h3>
                <p className="text-xs md:text-sm text-slate-400 leading-relaxed">
                  Guideline Traders manufactures elite-grade customized aluminium doors and windows. By employing slim visual profiles, multi-cavity thermal break technology, and heavy acoustic seals, we deliver gorgeous Western design layouts coupled with high physical durability.
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-white/5">
                <div className="flex items-start gap-3">
                  <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded mt-0.5"><VolumeX className="w-4 h-4" /></span>
                  <div>
                    <strong className="text-xs text-white uppercase tracking-wide">Sound Proofing</strong>
                    <p className="text-[11px] text-slate-400 mt-0.5">Heavy double or triple gas-filled safety glazing blocks outside traffic noise.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="p-1.5 bg-amber-500/10 text-amber-400 rounded mt-0.5"><Thermometer className="w-4 h-4" /></span>
                  <div>
                    <strong className="text-xs text-white uppercase tracking-wide">Thermal Shield</strong>
                    <p className="text-[11px] text-slate-400 mt-0.5">Heat and cold proof system guarantees comfortable interior temperatures.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* DETAILED CATEGORIES */}
            <div className="space-y-6">
                         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Sliding Windows & Doors */}
                <div className="bg-zinc-900 rounded border border-white/5 hover:border-amber-400/30 transition-all flex flex-col justify-between overflow-hidden group">
                  <div className="relative h-44 w-full bg-zinc-950 overflow-hidden">
                    <img 
                      src={aluminiumWindowImg} 
                      alt="Sleek Sliding Systems" 
                      className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">Sleek Sliding Systems</h4>
                      <p className="text-xs text-slate-400 mt-2">
                        Minimalist European sliding window and door systems. Perfect for visual continuity and wide patio openings.
                      </p>
                      <ul className="mt-4 text-[11px] text-slate-400 space-y-1">
                        <li>• Slim interlocking sightlines: 20mm</li>
                        <li>• Multi-point safety security lock mechanism</li>
                        <li>• Heavy-duty structural brass roller tracks</li>
                      </ul>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Sleek Sliding Systems', 'Aluminium Systems')}
                        className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* Casement Windows & Doors */}
                <div className="bg-zinc-900 rounded border border-white/5 hover:border-amber-400/30 transition-all flex flex-col justify-between overflow-hidden group">
                  <div className="relative h-44 w-full bg-zinc-950 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80" 
                      alt="Heavy Casement Systems" 
                      className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">Heavy Casement Systems</h4>
                      <p className="text-xs text-slate-400 mt-2">
                        Traditional outwards and inwards swing doors & windows. Features full double gasket compression isolation.
                      </p>
                      <ul className="mt-4 text-[11px] text-slate-400 space-y-1">
                        <li>• Superior wind-load resistant frames</li>
                        <li>• Double compression rubber weather gaskets</li>
                        <li>• Heavy duty friction stays hinges</li>
                      </ul>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Heavy Casement Systems', 'Aluminium Systems')}
                        className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* Slim Bifold Doors */}
                <div className="bg-zinc-900 rounded border border-white/5 hover:border-amber-400/30 transition-all flex flex-col justify-between overflow-hidden group">
                  <div className="relative h-44 w-full bg-zinc-950 overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80" 
                      alt="Luxury Bifold Doors" 
                      className="w-full h-full object-cover transition-all group-hover:scale-105 duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-white group-hover:text-amber-400 transition-colors">Luxury Bifold (Folding) Doors</h4>
                      <p className="text-xs text-slate-400 mt-2">
                        Folds seamlessly together to connect interior spaces with your garden, swimming pool, or terrace.
                      </p>
                      <ul className="mt-4 text-[11px] text-slate-400 space-y-1">
                        <li>• Maximum glass area for beautiful views</li>
                        <li>• Smooth bottom roller bearings track</li>
                        <li>• Multi-panel folding layout configurations</li>
                      </ul>
                    </div>
                    <div className="mt-6 pt-3 border-t border-white/5 flex justify-between items-center">
                      <span className="text-[10px] text-amber-500 font-bold uppercase tracking-tight">Up to 60% Discount on MRP</span>
                      <button 
                        onClick={() => handleOpenInquiry('Luxury Bifold Doors', 'Aluminium Systems')}
                        className="px-3 py-1.5 bg-zinc-800 hover:bg-amber-500 hover:text-black text-white text-xs font-bold rounded transition-all"
                      >
                        Inquire Now
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        )}

        {/* 4. DEDICATED CUSTOM ALUMINIUM PAGE */}
        {activeTab === 'custom-aluminium' && (
          <div className="space-y-12 animate-fadeIn">
            {/* Page Header */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <span className="text-xs text-amber-400 font-bold tracking-[0.3em] uppercase">GUIDELINE CUSTOM SYSTEMS</span>
              <h2 className="text-3xl md:text-5xl font-light text-white uppercase tracking-wider font-serif">
                Custom Aluminium Doors & Windows
              </h2>
              <p className="text-sm md:text-base text-slate-400 leading-relaxed">
                Detailing our custom-made, premium architectural solutions. We deliver highly customized glass framing to match precise luxury blueprints, structural wind loads, and acoustic targets.
              </p>
              <div className="w-16 h-0.5 bg-amber-400 mx-auto mt-6" />
            </div>

            {/* CORE VALUE BENEFITS BENTO */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Sound Proof */}
              <div className="bg-zinc-900 p-6 rounded-lg border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-500/10 transition-all" />
                <span className="p-3 bg-amber-500/10 text-amber-400 rounded-lg inline-block">
                  <VolumeX className="w-6 h-6" />
                </span>
                <h4 className="text-lg font-bold text-white mt-4">1. High-Performance Soundproofing</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  We use multi-chambered aluminium profiles loaded with advanced double gasket EPDM sealants. Combined with custom argon gas-filled Double Glazed Units (DGU), this configuration blocks outdoor city noises, traffic honking, and loud environments up to 45 decibels.
                </p>
                <div className="mt-4 text-[10px] text-amber-500 font-bold uppercase tracking-widest bg-black/40 p-2 rounded">
                  Up to 60% Discount on MRP
                </div>
              </div>

              {/* Heat and Cold Proof */}
              <div className="bg-zinc-900 p-6 rounded-lg border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-500/10 transition-all" />
                <span className="p-3 bg-amber-500/10 text-amber-400 rounded-lg inline-block">
                  <Thermometer className="w-6 h-6" />
                </span>
                <h4 className="text-lg font-bold text-white mt-4">2. Heat & Cold Thermal Barrier</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Our custom frames use premium polyamide "thermal break" strips placed between internal and external aluminium profiles. This stops hot summer air and cold winter breeze transfer, reducing your electricity bills for cooling and heating by up to 35%.
                </p>
                <div className="mt-4 text-[10px] text-amber-500 font-bold uppercase tracking-widest bg-black/40 p-2 rounded">
                  Up to 60% Discount on MRP
                </div>
              </div>

              {/* Western Look */}
              <div className="bg-zinc-900 p-6 rounded-lg border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-500/10 transition-all" />
                <span className="p-3 bg-amber-500/10 text-amber-400 rounded-lg inline-block">
                  <Sparkles className="w-6 h-6" />
                </span>
                <h4 className="text-lg font-bold text-white mt-4">3. Contemporary Western Look</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Inspired by ultra-sleek European minimalism. Features flush frames, hidden drainage pathways, and slim sightlines that maximize natural sunlight and offer gorgeous unobstructed views of the outdoors.
                </p>
                <div className="mt-4 text-[10px] text-amber-500 font-bold uppercase tracking-widest bg-black/40 p-2 rounded">
                  Up to 60% Discount on MRP
                </div>
              </div>

              {/* Premium Quality */}
              <div className="bg-zinc-900 p-6 rounded-lg border border-white/5 relative overflow-hidden group col-span-1 md:col-span-2 lg:col-span-1">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-500/10 transition-all" />
                <span className="p-3 bg-amber-500/10 text-amber-400 rounded-lg inline-block">
                  <ShieldCheck className="w-6 h-6" />
                </span>
                <h4 className="text-lg font-bold text-white mt-4">4. Certified Architectural Quality</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  We source only virgin T6 grade aluminium billets. Our frames do not sag, rot, rust, or twist under high humidity or direct tropical rain. Coated with top-tier PVDF electrostatic paints for color fastness over decades.
                </p>
                <div className="mt-4 text-[10px] text-amber-500 font-bold uppercase tracking-widest bg-black/40 p-2 rounded">
                  Up to 60% Discount on MRP
                </div>
              </div>

              {/* Highly Durable Glass */}
              <div className="bg-zinc-900 p-6 rounded-lg border border-amber-500/20 relative overflow-hidden group col-span-1 md:col-span-2">
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-amber-500/10 transition-all" />
                <span className="p-3 bg-amber-500/10 text-amber-400 rounded-lg inline-block">
                  <Maximize className="w-6 h-6" />
                </span>
                <h4 className="text-lg font-bold text-white mt-4">5. Highly Durable & High-Impact Safety Glass</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Every custom system is loaded with tough architectural safety glass. Options include:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3 text-[11px] text-slate-300">
                  <div className="bg-black/30 p-2 rounded">
                    <strong className="text-amber-400">Toughened (Tempered)</strong>
                    <p className="text-slate-400 text-[10px]">5x stronger than regular glass. Breaks into harmless granules if damaged.</p>
                  </div>
                  <div className="bg-black/30 p-2 rounded">
                    <strong className="text-amber-400">Low-E Coating</strong>
                    <p className="text-slate-400 text-[10px]">Microscopic metal oxide layer blocks UV and infrared solar radiation.</p>
                  </div>
                </div>
                <div className="mt-4 text-[10px] text-amber-500 font-bold uppercase tracking-widest bg-black/40 p-2 rounded">
                  Up to 60% Discount on MRP
                </div>
              </div>

            </div>

            {/* DYNAMIC CONSULTATION CONSULTANT REQUEST */}
            <div className="bg-zinc-950 p-6 md:p-10 rounded-lg border border-white/10 shadow-2xl relative">
              <div className="max-w-2xl mx-auto space-y-6">
                <div className="text-center space-y-2">
                  <h3 className="text-xl md:text-2xl font-serif text-white">Book a Specialized Consultation</h3>
                  <p className="text-xs text-slate-400">
                    Provide approximate window/door counts or dimensional specifications. Guideline Traders will deploy a hardware technician directly to your villa, apartment, or commercial site for detailed architectural measurement.
                  </p>
                </div>

                <div className="bg-zinc-900 p-5 rounded border border-white/5 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Estimated Window Count</label>
                      <select id="est-windows" className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 focus:border-amber-400 outline-none">
                        <option>1 - 5 units</option>
                        <option>6 - 15 units</option>
                        <option>16 - 30 units</option>
                        <option>Complete residential villa (30+ units)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Main Isolation Focus</label>
                      <select id="isolation-focus" className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 focus:border-amber-400 outline-none">
                        <option>Soundproofing (Noise Reduction)</option>
                        <option>Thermal insulation (Heat isolation)</option>
                        <option>Western aesthetics (Ultra slim frames)</option>
                        <option>All-around premium glass & security</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Target Frame Coating</label>
                    <select id="frame-coating" className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 focus:border-amber-400 outline-none">
                      <option>Matt Charcoal Black</option>
                      <option>Anodized Silver</option>
                      <option>Anodized Champagne Bronze</option>
                      <option>Wood Grain Finish</option>
                    </select>
                  </div>
                  
                  <button 
                    onClick={() => {
                      const estWindows = (document.getElementById('est-windows') as HTMLSelectElement)?.value || 'Not specified';
                      const isolationFocus = (document.getElementById('isolation-focus') as HTMLSelectElement)?.value || 'Not specified';
                      const frameCoating = (document.getElementById('frame-coating') as HTMLSelectElement)?.value || 'Not specified';
                      
                      handleOpenInquiry('Custom Aluminium Consultation', 'Aluminium Systems', {
                        estimatedWindows: estWindows,
                        primaryAcousticThermalFocus: isolationFocus,
                        anodizedFinishSelected: frameCoating
                      });
                    }}
                    className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all shadow-lg shadow-amber-500/10"
                  >
                    Generate Custom Inquiry Form
                  </button>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* 5. OWNER / ADMIN DASHBOARD */}
        {activeTab === 'owner-dashboard' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="border-b border-white/10 pb-4 flex justify-between items-center">
              <div>
                <span className="text-xs text-amber-500 font-bold tracking-widest uppercase">INTERNAL MANAGEMENT</span>
                <h2 className="text-2xl font-serif text-white">Guideline Traders Lead Dashboard</h2>
              </div>
              <button 
                onClick={() => { setActiveTab('kitchen'); setIsAdminAuthenticated(false); setAdminPassword(''); setAdminEmail(''); }}
                className="text-xs text-slate-400 hover:text-white underline"
              >
                Exit Dashboard
              </button>
            </div>

            {!isAdminAuthenticated ? (
              <div className="max-w-md mx-auto bg-zinc-950 p-6 rounded-lg border border-white/10 space-y-4">
                <div className="text-center space-y-1">
                  <Lock className="w-8 h-8 text-amber-500 mx-auto mb-2" />
                  <h3 className="text-base font-bold text-white">Owner Portal Access</h3>
                  <p className="text-xs text-slate-400">Enter your administrator email and password to review customer inquiries and captured leads.</p>
                </div>

                <form onSubmit={handleAdminLogin} className="space-y-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Email Address</label>
                    <input 
                      type="email"
                      required
                      placeholder="admin@guidelinetraders.com"
                      value={adminEmail}
                      onChange={(e) => setAdminEmail(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Password</label>
                    <input 
                      type="password"
                      required
                      placeholder="Enter password"
                      value={adminPassword}
                      onChange={(e) => setAdminPassword(e.target.value)}
                      className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-400"
                    />
                    {adminError && <p className="text-[10px] text-red-400 mt-1">{adminError}</p>}
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all"
                  >
                    Authenticate Securely
                  </button>
                </form>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Stats row */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-zinc-900 p-4 rounded border border-white/5">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">Total Captured Leads</span>
                    <p className="text-2xl font-bold text-white mt-1">{leads.length}</p>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded border border-white/5">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">New / Unaddressed</span>
                    <p className="text-2xl font-bold text-amber-400 mt-1">{leads.filter(l => l.status === 'new').length}</p>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded border border-white/5">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">Currently Contacted</span>
                    <p className="text-2xl font-bold text-blue-400 mt-1">{leads.filter(l => l.status === 'contacted').length}</p>
                  </div>
                  <div className="bg-zinc-900 p-4 rounded border border-white/5">
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">Closed / Quoted</span>
                    <p className="text-2xl font-bold text-emerald-400 mt-1">{leads.filter(l => l.status === 'closed').length}</p>
                  </div>
                </div>

                {/* Leads list */}
                {leads.length === 0 ? (
                  <div className="p-12 text-center bg-zinc-950 rounded-lg border border-white/5 space-y-2">
                    <MessageSquare className="w-8 h-8 text-slate-600 mx-auto" />
                    <p className="text-sm text-slate-400">No customer leads captured yet.</p>
                    <p className="text-xs text-slate-500">Go back and submit a test inquiry to see it appear immediately in this portal.</p>
                  </div>
                ) : (
                  <div className="bg-zinc-950 rounded-lg border border-white/10 overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-zinc-900 text-[10px] uppercase tracking-widest text-slate-400 border-b border-white/10">
                            <th className="p-4">Contact Info</th>
                            <th className="p-4">Requested Product</th>
                            <th className="p-4">Message / Requirements</th>
                            <th className="p-4">Status Action</th>
                            <th className="p-4 text-right">Delete</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-xs">
                          {leads.map((l) => (
                            <tr key={l.id} className="hover:bg-zinc-900/40">
                              <td className="p-4 space-y-1">
                                <p className="font-bold text-white">{l.name}</p>
                                <p className="text-slate-400 font-mono text-[11px]">{l.phone}</p>
                                <p className="text-slate-400 text-[11px]">{l.email}</p>
                                <p className="text-[10px] text-zinc-500">{l.date}</p>
                              </td>
                              <td className="p-4 space-y-1">
                                <span className="px-2 py-0.5 bg-amber-500/15 text-amber-400 text-[9px] font-bold tracking-widest rounded uppercase">
                                  {l.category}
                                </span>
                                <p className="font-medium text-slate-200 mt-1">{l.productName}</p>
                              </td>
                              <td className="p-4 space-y-2 max-w-xs">
                                <p className="text-slate-300 leading-normal whitespace-pre-line">{l.message}</p>
                                {l.details && (
                                  <div className="p-2 bg-black/40 rounded text-[10px] font-mono text-amber-300">
                                    <strong>Specs JSON:</strong>
                                    <pre className="whitespace-pre-wrap">{JSON.stringify(l.details, null, 2)}</pre>
                                  </div>
                                )}
                              </td>
                              <td className="p-4 space-y-1">
                                <div className="flex flex-col gap-1.5 w-28">
                                  <button 
                                    onClick={() => handleUpdateLeadStatus(l.id, 'new')}
                                    className={`px-2 py-1 rounded text-[10px] text-center font-bold uppercase tracking-wider ${l.status === 'new' ? 'bg-amber-500 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'}`}
                                  >
                                    ● New Lead
                                  </button>
                                  <button 
                                    onClick={() => handleUpdateLeadStatus(l.id, 'contacted')}
                                    className={`px-2 py-1 rounded text-[10px] text-center font-bold uppercase tracking-wider ${l.status === 'contacted' ? 'bg-blue-500 text-white' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'}`}
                                  >
                                    ➔ Contacted
                                  </button>
                                  <button 
                                    onClick={() => handleUpdateLeadStatus(l.id, 'closed')}
                                    className={`px-2 py-1 rounded text-[10px] text-center font-bold uppercase tracking-wider ${l.status === 'closed' ? 'bg-emerald-500 text-black' : 'bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'}`}
                                  >
                                    ✓ Closed
                                  </button>
                                </div>
                              </td>
                              <td className="p-4 text-right">
                                <button 
                                  onClick={() => handleDeleteLead(l.id)}
                                  className="p-1.5 bg-red-500/10 text-red-400 rounded border border-red-500/20 hover:bg-red-500 hover:text-white transition-all inline-block"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>
        )}

      </main>

      {/* FOOTER SECTION */}
      <footer className="mt-auto bg-black border-t border-white/10 py-10 px-4 md:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-base font-serif text-amber-400 uppercase tracking-widest">Guideline Traders</h4>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Wholesale distribution partners for premium modular kitchen cabinets, high-isolation window frames, and wardrobe hardware accessories. 
            </p>
            <div className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
              Limited Time Offers: Up to 50% to 60% discount on MRP.
            </div>
          </div>

          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500">Core Portfolios</span>
              <ul className="text-xs text-slate-400 space-y-2 mt-3">
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('kitchen')}>Modular Kitchen</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('wardrobe')}>Wardrobe Hardware</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('aluminium')}>Aluminium Systems</li>
                <li className="hover:text-white cursor-pointer" onClick={() => setActiveTab('custom-aluminium')}>Custom Windows Page</li>
              </ul>
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500">Key Accessories</span>
              <ul className="text-xs text-slate-400 space-y-2 mt-3">
                <li>PREMIUM & Wire Baskets</li>
                <li>Inotech Tandem Box</li>
                <li>Voice Control Chimney</li>
                <li>Hydraulic Hinges (0/8/15)</li>
              </ul>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <span className="text-[10px] font-mono uppercase tracking-widest text-amber-500">Business Inquiry</span>
            <div className="space-y-1.5 text-xs text-slate-400 font-mono">
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <a href="tel:9906590953" className="hover:text-amber-400 transition-all">+91 9906590953</a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <a href="mailto:guidelinec0sgr@gmail.com" className="hover:text-amber-400 transition-all">guidelinec0sgr@gmail.com</a>
              </p>
              <p className="flex items-center gap-2">
                <MessageSquare className="w-3.5 h-3.5 text-emerald-400 fill-emerald-500/20" />
                <a 
                  href="https://wa.me/919906590953?text=Hi%20Guideline%20Traders,%20I'm%20interested%20in%20your%20products." 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-emerald-400 hover:text-emerald-300 font-bold transition-all"
                >
                  WhatsApp Chat
                </a>
              </p>
              <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-amber-400" /> Guideline Hub, India</p>
            </div>
            <button 
              onClick={() => handleOpenInquiry('General Quote Request', 'Footer')}
              className="mt-3 w-full py-2 bg-zinc-900 border border-white/10 hover:border-amber-400 text-amber-300 hover:text-black hover:bg-amber-500 text-xs font-bold uppercase tracking-wider rounded transition-all"
            >
              Consult Now
            </button>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-white/5 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-[10px] tracking-widest text-slate-500 uppercase gap-4">
          <span>© 2026 GUIDELINE TRADERS. ALL RIGHTS RESERVED.</span>
          <div className="flex gap-4">
            <span className="cursor-pointer hover:text-white" onClick={() => setActiveTab('owner-dashboard')}>[ Leads Login ]</span>
            <span>NO PRICE LABELS POLICY</span>
            <span>FLAT 50% - 60% OFF MRP</span>
          </div>
        </div>
      </footer>


      {/* INTERACTIVE BASKET CUSTOMIZER MODAL */}
      {isBasketCustomizerOpen && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f0f0f] border border-white/10 rounded-lg p-6 max-w-lg w-full relative animate-fadeIn space-y-5">
            <button 
              onClick={() => setIsBasketCustomizerOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-white/10 pb-3">
              <span className="text-[9px] uppercase tracking-widest text-amber-400 font-bold">KITCHEN BASKETS MODULE</span>
              <h3 className="text-xl font-serif text-white mt-1">Configure your {basketType} Basket</h3>
            </div>

            <div className="space-y-4">
              {/* Basket Style Choice */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-2">Select Basket Style</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {(['Plain Basket', 'Cup & Saucer', 'Cutlery', 'Plate Basket', 'Wicker Basket'] as const).map((style) => (
                    <button
                      key={style}
                      onClick={() => setBasketStyle(style)}
                      className={`px-3 py-2 text-xs rounded text-center border font-medium transition-all ${basketStyle === style ? 'bg-amber-500 border-amber-500 text-black' : 'bg-zinc-900 border-white/5 text-slate-300 hover:border-white/20'}`}
                    >
                      {style}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick specs representation drawing based on chosen style */}
              <div className="p-4 bg-zinc-950 rounded border border-white/5 space-y-2">
                <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Interactive Spec Visualization</span>
                <div className="h-16 flex items-center justify-center gap-1.5 border border-dashed border-white/10 rounded relative overflow-hidden bg-zinc-900">
                  {basketStyle === 'Plain Basket' && <div className="text-[11px] text-slate-400">Mesh Steel Basket (Flat base, extreme aeration)</div>}
                  {basketStyle === 'Cup & Saucer' && <div className="text-[11px] text-slate-400">Multi-tier specialized loops for fine cups & mugs</div>}
                  {basketStyle === 'Cutlery' && <div className="text-[11px] text-slate-400">Segmented slots with premium composite separation dividers</div>}
                  {basketStyle === 'Plate Basket' && <div className="text-[11px] text-slate-400">Vertical spacing slots securely holding dining plates</div>}
                  {basketStyle === 'Wicker Basket' && <div className="text-[11px] text-slate-400">Organic luxury wood woven style for onion/potato pantry</div>}
                </div>
                <div className="flex justify-between text-[11px] text-slate-400">
                  <span>Material grade:</span>
                  <span className="text-amber-400 font-bold">{basketType === 'Wire' ? 'SS304 Premium Wire' : 'PREMIUM Anti-dust Composite Plate'}</span>
                </div>
              </div>

              {/* Basket Dimensions */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Cabinet Width</label>
                  <select 
                    value={basketWidth} 
                    onChange={(e) => setBasketWidth(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-amber-400"
                  >
                    <option>15 inches</option>
                    <option>17 inches</option>
                    <option>19 inches</option>
                    <option>21 inches</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Cabinet Depth</label>
                  <select 
                    value={basketDepth} 
                    onChange={(e) => setBasketDepth(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-amber-400"
                  >
                    <option>20 inches</option>
                    <option>22 inches</option>
                    <option>24 inches</option>
                  </select>
                </div>
              </div>

              {/* Quantity Selector */}
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1.5">Basket Amount (Quantity Needed)</label>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setBasketQuantity(Math.max(1, basketQuantity - 1))}
                    className="p-1.5 bg-zinc-900 border border-white/15 rounded text-white hover:border-amber-400"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-bold text-white px-3 font-mono">{basketQuantity}</span>
                  <button 
                    onClick={() => setBasketQuantity(basketQuantity + 1)}
                    className="p-1.5 bg-zinc-900 border border-white/15 rounded text-white hover:border-amber-400"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-zinc-500 ml-auto">All hardware sets include luxury soft-close drawer slides.</span>
                </div>
              </div>

              <div className="text-[10px] text-amber-500 uppercase font-black tracking-widest pt-1">
                ⚠️ NO PRICES LISTED • UP TO 50% - 60% DISCOUNT ON MRP DEFINED
              </div>
            </div>

            <div className="flex justify-between items-center gap-4 pt-4 border-t border-white/10">
              <span className="text-slate-400 text-xs">Estimated: {basketQuantity} x {basketType} ({basketStyle})</span>
              <div className="flex gap-2">
                <button 
                  onClick={() => setIsBasketCustomizerOpen(false)}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 rounded text-slate-300 text-xs uppercase"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleBasketInquirySubmit}
                  className="px-4 py-2 bg-amber-500 hover:bg-amber-600 rounded text-black text-xs font-bold uppercase tracking-wider"
                >
                  Generate Inquiry Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* LEADS CAPTURE INQUIRY OVERLAY MODAL */}
      {isInquiryModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#0d0d0d] border border-amber-500/30 rounded-lg p-6 max-w-md w-full relative animate-fadeIn space-y-5">
            <button 
              onClick={() => setIsInquiryModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1"
            >
              <X className="w-5 h-5" />
            </button>

            {isSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-12 h-12 bg-amber-500/20 text-amber-400 rounded-full flex items-center justify-center mx-auto border border-amber-400 animate-spin">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-serif text-white">Inquiry Received Successfully!</h3>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Guideline Traders has registered your lead. A premium quotation officer will reach out with the custom catalogue catalog and up to 60% discount details!
                </p>
              </div>
            ) : (
              <>
                <div className="border-b border-white/10 pb-3">
                  <span className="text-[9px] uppercase tracking-widest text-amber-400 font-bold">LEAD CAPTURE FORM</span>
                  <h3 className="text-lg font-serif text-white mt-0.5">Inquire for product:</h3>
                  <p className="text-xs text-amber-300 font-medium mt-1 uppercase font-mono tracking-wide">
                    {inquiryProduct?.name} • Up to 50% to 60% Discount Applied
                  </p>
                </div>

                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Full Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={leadForm.name}
                      onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Phone Number *</label>
                      <input 
                        type="tel" 
                        required
                        placeholder="e.g. 98765-XXXXX"
                        value={leadForm.phone}
                        onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Email Address</label>
                      <input 
                        type="email" 
                        placeholder="e.g. name@domain.com"
                        value={leadForm.email}
                        onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                        className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-400"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-wider text-slate-400 mb-1">Specific Message / Custom Dimensions</label>
                    <textarea 
                      rows={3}
                      value={leadForm.message}
                      onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })}
                      className="w-full bg-black border border-white/10 rounded px-3 py-2 text-xs text-slate-200 outline-none focus:border-amber-400 resize-none"
                    />
                  </div>

                  <div className="bg-amber-500/5 p-3 rounded text-[10px] text-amber-300 leading-relaxed border border-amber-500/20">
                    ℹ️ No pricing will be shared on public layouts. Your exclusive builder catalog containing up to 60% discount on maximum retail price (MRP) will be dispatched directly to your whatsapp / email.
                  </div>

                  <div className="flex justify-end gap-2 pt-2 flex-wrap">
                    <button 
                      type="button"
                      onClick={() => setIsInquiryModalOpen(false)}
                      className="px-4 py-2 bg-zinc-900 text-xs font-bold uppercase rounded hover:bg-zinc-800 text-slate-400 mr-auto"
                    >
                      Cancel
                    </button>
                    <button 
                      type="button"
                      onClick={() => {
                        const messageText = `Hi Guideline Traders, I am interested in *${inquiryProduct?.name || 'General Inquiry'}* from the *${inquiryProduct?.category || activeTab}* category.\n\nMy Details:\n- Name: ${leadForm.name || 'Not specified'}\n- Phone: ${leadForm.phone || 'Not specified'}\n- Message: ${leadForm.message || 'I would like to get more information and a quote.'}`;
                        const encodedText = encodeURIComponent(messageText);
                        window.open(`https://wa.me/919906590953?text=${encodedText}`, '_blank');
                      }}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider rounded transition-all shadow-md flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 fill-white/10" />
                      Inquire on WhatsApp
                    </button>
                    <button 
                      type="submit"
                      className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold uppercase tracking-wider rounded transition-all shadow-md"
                    >
                      Submit Lead
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919906590953?text=Hi%20Guideline%20Traders,%20I%20have%20a%20query%20about%20your%20premium%20hardware%20and%20modular%20kitchen%20products."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-3 rounded-full shadow-2xl flex items-center gap-2 font-bold text-xs tracking-wider border border-emerald-500/30 transition-all hover:scale-105"
        id="floating-whatsapp"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
        </span>
        <MessageSquare className="w-4 h-4 text-white fill-white/10" />
        <span>WhatsApp Query</span>
      </a>

    </div>
  );
}
