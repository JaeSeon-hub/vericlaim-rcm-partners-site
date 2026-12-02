import React, { useState, useEffect, useCallback } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  X,
  ChevronLeft,
  ChevronRight,
  Lock,
  FileCheck2,
  Activity,
  DollarSign,
  Clock,
  Users,
  Sparkles,
  Building2,
  Stethoscope,
  ClipboardCheck,
  RefreshCw,
  Award,
  Mail,
  Calendar,
  Eye,
  Menu,
  Server,
  KeyRound,
} from 'lucide-react';

/**
 * ============================================================================
 * VERICLAIM RCM PARTNERS — EXECUTIVE CONFIGURATION & CO-FOUNDER DATA
 * Palette (60/30/10):
 *  - 60% Deep Navy Canvas: #0B1626 (Page), #0E1C30 (Section), #172D4D (Cards)
 *  - 30% Soft Ivory Text:  #F4F1EA (Headings), #C5C9D3 / #9AA6B8 (Muted Copy)
 *  - 10% Antique Gold CTA: #B58A45 (Primary), #C89B52 (Hover), #DFB874 (Highlight)
 * ============================================================================
 */

const COMPANY = {
  name: 'VeriClaim',
  subname: 'RCM PARTNERS',
  tagline: 'US Healthcare Medical Billing & Revenue Cycle Operations',
  email: 'partnerships@vericlaimrcm.com',
};

// Replace with your live Web3Forms access key once created
const WEB3FORMS_ACCESS_KEY = '2fba53a0-49df-49e0-a7cc-168ce669088e';

// Live Cal.com discovery & audit booking link
const CALENDAR_BOOKING_URL = 'https://cal.com/vericlaim-partners/rcm-audit';

const createExecutivePortraitDataUri = (initials, suitColor, bgAccent) => {
  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#172D4D"/>
        <stop offset="60%" stop-color="#0E1C30"/>
        <stop offset="100%" stop-color="${bgAccent}"/>
      </linearGradient>
      <linearGradient id="goldRim" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#DFB874" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#B58A45" stop-opacity="0.1"/>
      </linearGradient>
    </defs>
    <rect width="240" height="240" fill="url(#bgGrad)"/>
    <circle cx="195" cy="45" r="75" fill="url(#goldRim)"/>
    <path d="M36 240 C36 186, 74 166, 120 166 C166 166, 204 186, 204 240 Z" fill="${suitColor}" opacity="0.92"/>
    <polygon points="106,168 120,198 134,168" fill="#F4F1EA" opacity="0.9"/>
    <polygon points="116,178 120,218 124,178" fill="#B58A45"/>
    <circle cx="120" cy="102" r="42" fill="#E6CCB2"/>
    <rect x="78" y="76" width="84" height="52" rx="14" fill="#0B1626" fill-opacity="0.82" stroke="#B58A45" stroke-width="2"/>
    <text x="120" y="109" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-weight="800" font-size="26" fill="#F4F1EA" letter-spacing="1.5">${initials}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const CO_FOUNDERS = [
  {
    id: 'jayson-abrio',
    firstName: 'Jayson',
    name: 'Jayson Abrio',
    initials: 'JA',
    image: '/team/jayson.jpg',
    fallbackPortrait: createExecutivePortraitDataUri('JA', '#10233E', '#2A2317'),
    role: 'Co-Founder • Business Lead & Client Relations',
    shortRole: 'Business & Client Lead',
    badge: '6+ Yrs US Healthcare & RCM Leadership',
    signatureEdge: 'Direct partner governance, clear SLAs, and executive KPI reporting',
    shortBio:
      'Team Lead & SME across US Healthcare Provider RCM, end-to-end claims ownership, client onboarding, and account strategy.',
    extendedBio:
      'Jayson leads clinic partnerships, SLA governance, and end-to-end revenue cycle strategy for VeriClaim RCM Partners. With over 6 years of hands-on US healthcare provider RCM leadership, he bridges clinical front-desk teams and back-office billing pods to eliminate claim bottlenecks, shorten Days in AR, and deliver transparent executive reporting.',
    specialties: [
      'End-to-End RCM Strategy',
      'US Clinic Onboarding & SLAs',
      'Multi-Specialty Claims SME',
      'Payer Escalation Governance',
      'KPI & Aging AR Analytics',
    ],
    responsibilities: [
      'Serves as direct executive point-of-contact for US practice owners, CFOs, and billing directors.',
      'Architects custom 30-day pilot workflows aligned to each clinic’s EHR, clearinghouse, and payer mix.',
      'Conducts bi-weekly revenue scorecard reviews tracking Clean Claim Rate, Net Collection Rate, and Days in AR.',
    ],
    portfolioUrl: 'https://jayson-abrio-rcm.vercel.app',
    portfolioLabel: "View Jayson's Executive Portfolio",
  },
  {
    id: 'pamela-capia',
    firstName: 'Pamela',
    name: 'Pamela Capia',
    initials: 'PC',
    image: '/team/pamela.jpg',
    fallbackPortrait: createExecutivePortraitDataUri('PC', '#1A2E4C', '#332614'),
    role: 'Co-Founder • Eligibility & Training Lead',
    shortRole: 'Eligibility & Training Lead',
    badge: '14+ Yrs US Payer, Optum PBM & Billing',
    signatureEdge: 'Pre-visit VOB & auth precision that stops front-end denials early',
    shortBio:
      'Former Optum internal trainer & senior medical biller specializing in eligibility verification, prior auths, and specialist onboarding.',
    extendedBio:
      'Pamela brings more than 14 years of deep US payer, Optum PBM, and provider medical billing expertise. As VeriClaim’s Eligibility & Training Lead, she designs front-end verification protocols and trains every specialist to catch coordination-of-benefits, deductible, and prior authorization issues 48–72 hours before the patient arrives.',
    specialties: [
      'US Commercial & Medicare VOB',
      'Prior Authorization Mastery',
      'Optum / PBM Payer Workflows',
      'Specialist Curriculum & Training',
      'Front-End Denial Prevention',
    ],
    responsibilities: [
      'Oversees all pre-visit insurance eligibility, benefits breakdowns, and complex prior authorization queues.',
      'Leads internal VeriClaim specialist certification so every pod member meets US payer compliance standards.',
      'Eliminates front-end CO-197 / CO-27 eligibility & authorization rejections prior to date of service.',
    ],
    portfolioUrl: 'https://pamela-capia-rcm.netlify.app/',
    portfolioLabel: "View Pamela's Executive Portfolio",
  },
  {
    id: 'jhan-raphael-libay',
    firstName: 'Jhan Raphael',
    name: 'Jhan Raphael Libay',
    initials: 'JL',
    image: '/team/jhan.jpg',
    fallbackPortrait: createExecutivePortraitDataUri('JL', '#132845', '#272018'),
    role: 'Co-Founder • Operations & Quality Lead',
    shortRole: 'Operations & QA Lead',
    badge: 'Healthcare SME & Quality Assurance',
    signatureEdge: 'Dual-layer QA audits and SOP redundancy for uninterrupted daily billing',
    shortBio:
      'Leads internal QA audits, complex claim escalations, SOP documentation, and first-pass accuracy controls across all client pods.',
    extendedBio:
      'Jhan directs daily operational execution and rigorous Quality Assurance across all VeriClaim client pods. By instituting dual-layer claim audits, living SOP playbooks, and zero-single-point-of-failure cross-training, he ensures every US clinic enjoys uninterrupted daily billing continuity and 98.4%+ first-pass accuracy.',
    specialties: [
      'RCM Quality Assurance Audits',
      'Clinic-Specific SOP Playbooks',
      'Complex Claim Escalations',
      'Cross-Pod Redundancy Control',
      'First-Pass Yield Optimization',
    ],
    responsibilities: [
      'Performs random and targeted pre-submission QA audits on high-dollar claims and modifier combinations.',
      'Maintains clinic-specific standard operating procedures (SOPs) for seamless backup coverage.',
      'Resolves multi-payer claim edits and clearinghouse rejections before they age past 14 days.',
    ],
    portfolioUrl: null,
    portfolioLabel: null,
  },
  {
    id: 'mark-aguilar',
    firstName: 'Mark',
    name: 'Mark Aguilar',
    initials: 'MA',
    image: '/team/mark.jpg',
    fallbackPortrait: createExecutivePortraitDataUri('MA', '#152A48', '#2C2316'),
    role: 'Co-Founder • Claims & Reconciliation Lead',
    shortRole: 'Claims & ERA Lead',
    badge: 'US Medical Claims & Payment Posting',
    signatureEdge: 'Clean 837 scrubbing and penny-accurate 835 ERA/EOB ledger balancing',
    shortBio:
      'Specializes in clean claim scrubbing, EOB/ERA payment posting, ledger reconciliation, and payer variance resolution.',
    extendedBio:
      'Mark spearheads clean claim scrubbing and financial payment reconciliation. He ensures every charge batch passes NCCI bundling, CPT/ICD-10 medical necessity, and payer-specific modifier rules—followed by meticulous line-item ERA/EOB posting so patient ledgers and bank deposits match to the cent.',
    specialties: [
      'CPT / ICD-10 Modifier Scrubbing',
      '835 ERA & Manual EOB Posting',
      'Patient & Payer Ledger Balancing',
      'Underpayment Variance Detection',
      'Clearinghouse Batch Management',
    ],
    responsibilities: [
      'Manages daily electronic 837P/837I claim scrubbing across Availity, Office Ally, Waystar, and Tebra.',
      'Reconciles daily 835 ERAs and paper EOBs, flagging contractual underpayments and secondary crossover claims.',
      'Maintains clean, audit-ready patient balances so clinics collect accurate copays and coinsurance.',
    ],
    portfolioUrl: null,
    portfolioLabel: null,
  },
  {
    id: 'ray-rendel-serrano',
    firstName: 'Ray Rendel',
    name: 'Ray Rendel Serrano',
    initials: 'RS',
    image: '/team/ray.jpg',
    fallbackPortrait: createExecutivePortraitDataUri('RS', '#122642', '#2E2415'),
    role: 'Co-Founder • Claims Processing & Denial Lead',
    shortRole: 'Claims & Denial Lead',
    badge: 'Claims Execution & CARC Denial Disputes',
    signatureEdge: 'Fast CARC/RARC appeals and 30/60/90+ AR recovery to unlock cash flow',
    shortBio:
      'Drives first-time-right claim submission, denial root-cause appeals, and rapid payer follow-up to accelerate reimbursements.',
    extendedBio:
      'Ray commands VeriClaim’s AR recovery and denial dispute desk. Specializing in CARC/RARC root-cause analysis, clinical medical-necessity appeal packets, and direct payer phone escalations, he systematically liquidates stalled 30/60/90/120+ day insurance receivables into collected clinic cash flow.',
    specialties: [
      'CARC / RARC Root-Cause Appeals',
      '30 / 60 / 90+ Aging AR Recovery',
      'Direct US Payer Phone Follow-Up',
      'Timely Filing Protection',
      'Medical Necessity Appeal Packets',
    ],
    responsibilities: [
      'Executes aggressive follow-up on unpaid commercial, Medicare, and Medicaid claims starting at day 21.',
      'Drafts evidence-backed reconsideration and formal appeal packets to overturn wrongful payer denials.',
      'Feeds denial root-cause trends back to front-end teams to permanently stop repeat rejections.',
    ],
    portfolioUrl: null,
    portfolioLabel: null,
  },
];

const SERVICES = [
  {
    code: '01 / PRE-VISIT PROTECTION',
    title: 'Eligibility & Benefits Verification',
    desc: 'Comprehensive active coverage checks, deductible/out-of-pocket calculations, plan exclusions, and secondary payer discovery completed 48–72 hours ahead of appointments.',
    metrics: '< 24 Hr Turnaround',
    icon: ClipboardCheck,
  },
  {
    code: '02 / UTILIZATION MANAGEMENT',
    title: 'Prior Authorizations & Referrals',
    desc: 'End-to-end clinical packet assembly, payer portal & phone submission, status tracking, and expiration alerts so high-value procedures never get denied for missing auths.',
    metrics: '99.1% Auth Accuracy',
    icon: FileCheck2,
  },
  {
    code: '03 / FIRST-PASS EXCELLENCE',
    title: 'Charge Entry & Clean Claim Scrubbing',
    desc: 'Rigorous validation of CPT, HCPCS, ICD-10 pointers, NCCI edits, and payer-specific modifiers before electronic 837 transmission through your clearinghouse.',
    metrics: '98.4% Clean Claim Rate',
    icon: Sparkles,
  },
  {
    code: '04 / REVENUE RECOVERY',
    title: 'Denial Management & CARC Appeals',
    desc: 'Same-week triage of CARC/RARC rejections, corrected claim resubmissions, and clinical medical-necessity appeal letters to recover trapped practice revenue.',
    metrics: '48-Hr Denial Triage',
    icon: RefreshCw,
  },
  {
    code: '05 / AGING RECEIVABLES',
    title: 'Aggressive 30/60/90+ AR Follow-Up',
    desc: 'Systematic payer portal audits and live US payer representative calls to break stalled claims loose before timely filing windows expire.',
    metrics: '-34% Days in AR',
    icon: Activity,
  },
  {
    code: '06 / FINANCIAL PRECISION',
    title: 'ERA / EOB Payment Posting & Reconciliation',
    desc: 'Line-item 835 electronic remittance and manual EOB posting, contractual adjustment verification, secondary claim triggers, and daily deposit balancing.',
    metrics: '100% Ledger Accuracy',
    icon: DollarSign,
  },
];

const PRICING_PLANS = [
  {
    tier: 'DEDICATED SPECIALIST POD',
    name: 'Single-Seat RCM Retainer',
    price: '$1,850',
    unit: '/ month flat retainer',
    subtitle:
      'Ideal for solo practitioners & growing specialty clinics needing dedicated daily coverage.',
    badgeLabel: 'SELECTED POD',
    summaryNote:
      'Best fit when you need a dedicated senior specialist on VOB, prior auths, or claims/AR with built-in co-founder QA.',
    features: [
      '1 Dedicated Full-Time Senior RCM Specialist (160 hrs/mo)',
      'Cross-trained backup coverage (Zero sick-day gaps)',
      'Eligibility verification, prior auths, or claims/AR focus',
      'Synced to US clinic hours (EST / CST / MST / PST)',
      'Co-founder QA oversight & weekly productivity scorecard',
    ],
    ctaLabel: 'Start 30-Day Flexible Pilot',
  },
  {
    tier: 'MOST POPULAR • END-TO-END POD',
    name: 'Full-Cycle Clinic RCM Pod',
    price: '$3,400',
    unit: '/ month • 2 Specialists + QA Lead',
    subtitle:
      'Complete pre-visit to payment-posting operations led directly by our Co-Founder team.',
    badgeLabel: 'RECOMMENDED POD',
    summaryNote:
      'Our flagship turnkey pod pairing front-end VOB/auth and back-end claims/AR with bi-weekly co-founder revenue reviews.',
    features: [
      '2 Dedicated Specialists (Front-End VOB/Auth + Back-End Claims/AR)',
      '98.4%+ Clean Claim scrubbing & daily electronic submission',
      'Full CARC/RARC denial appeals & 30/60/90+ AR recovery',
      'Daily 835 ERA / EOB payment posting & ledger reconciliation',
      'Bi-weekly executive revenue review with VeriClaim Co-Founders',
    ],
    ctaLabel: 'Schedule Free RCM Audit',
  },
  {
    tier: 'MULTI-PROVIDER & BILLING AGENCIES',
    name: 'Enterprise & White-Label Pods',
    price: 'Custom',
    unit: '/ multi-seat pod architecture',
    subtitle:
      'Scalable white-label back-office pods for multi-location groups & US medical billing companies.',
    badgeLabel: 'SELECTED POD',
    summaryNote:
      'Tailored multi-seat pod architecture with dedicated team leads, legacy AR cleanup, and custom SLA commitments.',
    features: [
      'Custom 3–10+ specialist pod with dedicated Team Lead',
      'Legacy 90–180+ day AR cleanup & EHR migration support',
      'Seamless white-label Slack / Microsoft Teams integration',
      'Custom SLA turnaround guarantees & dedicated QA auditor',
      'Volume retainer discounts & flexible seat scaling',
    ],
    ctaLabel: 'Request Custom Enterprise Scope',
  },
];

function FounderAvatar({
  founder,
  sizeClass = 'w-16 h-16 rounded-2xl',
  borderClass = 'border-2 border-[#B58A45]/45',
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const activeSrc = !imgFailed && founder.image ? founder.image : founder.fallbackPortrait;

  return (
    <div
      className={`${sizeClass} ${borderClass} relative overflow-hidden bg-[#0B1626] shrink-0 shadow-md select-none`}
    >
      {activeSrc ? (
        <img
          src={activeSrc}
          alt={founder.name}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top block transition-transform duration-300 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center font-extrabold text-[#DFB874] bg-[#0B1626]">
          {founder.initials}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [selectedPodIndex, setSelectedPodIndex] = useState(1);
  const [selectedFounderIndex, setSelectedFounderIndex] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [auditForm, setAuditForm] = useState({
    fullName: '',
    clinicName: '',
    workEmail: '',
    ehrSystem: '',
    monthlyVolume: '500 – 2,000 Claims / Mo',
    preferredPlan: 'Full-Cycle Clinic RCM Pod ($3,400)',
    notes: '',
  });
  const [auditSubmitted, setAuditSubmitted] = useState(false);
  const [isSubmittingAudit, setIsSubmittingAudit] = useState(false);
  const [auditError, setAuditError] = useState('');

  const selectedPod = PRICING_PLANS[selectedPodIndex];
  const selectedFounder =
    selectedFounderIndex !== null ? CO_FOUNDERS[selectedFounderIndex] : null;

  const openFounderModal = useCallback((index) => {
    setSelectedFounderIndex(index);
    requestAnimationFrame(() => {
      setIsModalVisible(true);
    });
  }, []);

  const closeFounderModal = useCallback(() => {
    setIsModalVisible(false);
    setTimeout(() => {
      setSelectedFounderIndex(null);
    }, 200);
  }, []);

  const showPrevFounder = useCallback(() => {
    setSelectedFounderIndex((prev) =>
      prev === null ? 0 : (prev - 1 + CO_FOUNDERS.length) % CO_FOUNDERS.length
    );
  }, []);

  const showNextFounder = useCallback(() => {
    setSelectedFounderIndex((prev) =>
      prev === null ? 0 : (prev + 1) % CO_FOUNDERS.length
    );
  }, []);

  useEffect(() => {
    if (selectedFounderIndex === null) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeFounderModal();
      if (e.key === 'ArrowLeft') showPrevFounder();
      if (e.key === 'ArrowRight') showNextFounder();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedFounderIndex, closeFounderModal, showPrevFounder, showNextFounder]);

  const scrollToAuditWithContext = (contextLabel) => {
    if (contextLabel) {
      setAuditForm((prev) => ({
        ...prev,
        preferredPlan: contextLabel,
      }));
    }
    setAuditError('');
    if (selectedFounderIndex !== null) {
      closeFounderModal();
    }
    setMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById('audit');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 120);
  };

  const handleAuditSubmit = async (e) => {
    e.preventDefault();
    setAuditError('');

    if (!WEB3FORMS_ACCESS_KEY) {
      setAuditError(
        `Form endpoint is not configured yet—please email ${COMPANY.email} directly.`
      );
      return;
    }

    setIsSubmittingAudit(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `New VeriClaim RCM Audit: ${auditForm.clinicName}`,
          from_name: `${COMPANY.name} ${COMPANY.subname} Web Audit`,
          contact_name: auditForm.fullName,
          clinic_or_agency: auditForm.clinicName,
          replyto: auditForm.workEmail,
          ehr_or_clearinghouse: auditForm.ehrSystem || 'Not specified',
          monthly_claim_volume: auditForm.monthlyVolume,
          selected_focus: auditForm.preferredPlan,
          bottlenecks_and_notes: auditForm.notes || 'None provided',
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Submission failed');
      }

      setAuditSubmitted(true);
    } catch (err) {
      setAuditError(
        `Unable to send automatically right now—please email ${COMPANY.email} directly.`
      );
    } finally {
      setIsSubmittingAudit(false);
    }
  };

  const resetAuditForm = () => {
    setAuditSubmitted(false);
    setAuditError('');
    setAuditForm({
      fullName: '',
      clinicName: '',
      workEmail: '',
      ehrSystem: '',
      monthlyVolume: '500 – 2,000 Claims / Mo',
      preferredPlan: selectedPod
        ? `${selectedPod.name} (${selectedPod.price})`
        : 'Full-Cycle Clinic RCM Pod ($3,400)',
      notes: '',
    });
  };

  return (
    <div className="min-h-screen bg-[#0B1626] text-[#F4F1EA] antialiased selection:bg-[#B58A45] selection:text-[#0B1626] overflow-x-hidden">
      {/* =====================================================================
          STICKY EXECUTIVE NAVIGATION BAR
          ===================================================================== */}
      <header className="sticky top-0 z-40 bg-[#0B1626]/92 backdrop-blur-md border-b border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-full bg-[#172D4D] border-2 border-[#B58A45] flex items-center justify-center font-extrabold text-sm tracking-wider text-[#F4F1EA] shadow-md group-hover:bg-[#B58A45] group-hover:text-[#0B1626] transition-colors">
              VC
            </div>
            <div>
              <div className="text-lg font-extrabold tracking-tight text-[#F4F1EA] leading-none">
                {COMPANY.name}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#DFB874] mt-1 font-semibold">
                {COMPANY.subname}
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#C5C9D3]">
            <a href="#services" className="hover:text-[#DFB874] transition-colors">
              Services
            </a>
            <a href="#pricing" className="hover:text-[#DFB874] transition-colors">
              Pricing
            </a>
            <a href="#security" className="hover:text-[#DFB874] transition-colors">
              HIPAA Security
            </a>
            <a href="#founders" className="hover:text-[#DFB874] transition-colors">
              Co-Founders
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToAuditWithContext('Complimentary 48-Hr RCM Audit')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs sm:text-sm shadow-lg shadow-[#B58A45]/20 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Book Free RCM Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2.5 rounded-xl bg-[#172D4D] border border-[#27446E] text-[#F4F1EA]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#0E1C30] border-b border-[#27446E] px-4 pt-3 pb-5 space-y-3">
            <a
              href="#services"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#F4F1EA] hover:text-[#DFB874]"
            >
              Services
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#F4F1EA] hover:text-[#DFB874]"
            >
              Pricing
            </a>
            <a
              href="#security"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#F4F1EA] hover:text-[#DFB874]"
            >
              HIPAA Security
            </a>
            <a
              href="#founders"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-sm font-medium text-[#F4F1EA] hover:text-[#DFB874]"
            >
              Co-Founders
            </a>
            <button
              type="button"
              onClick={() => scrollToAuditWithContext('Complimentary 48-Hr RCM Audit')}
              className="w-full py-3 rounded-xl bg-[#B58A45] text-[#0B1626] font-bold text-sm flex items-center justify-center gap-2"
            >
              <span>Book Free RCM Audit</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </header>

      {/* =====================================================================
          HERO SECTION + PAMELA PEEKING + INTERACTIVE CO-FOUNDERS STRIP
          ===================================================================== */}
      <section
        id="top"
        className="relative pt-10 pb-16 lg:pt-14 lg:pb-22 overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at 78% 20%, rgba(181, 138, 69, 0.16), transparent 48%), radial-gradient(circle at 15% 10%, rgba(23, 45, 77, 0.8), transparent 45%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#172D4D] border border-[#B58A45]/50 text-[11px] font-mono uppercase tracking-wider text-[#DFB874]">
                <span className="w-2 h-2 rounded-full bg-[#DFB874] animate-pulse" />
                <span>NOW ONBOARDING US CLINICS &amp; BILLING PARTNERS</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-extrabold tracking-tight leading-[1.08] text-[#F4F1EA]">
                Accelerating US{' '}
                <span className="italic font-serif font-normal text-[#DFB874] whitespace-nowrap">
                  Revenue Cycles
                </span>{' '}
                with Veteran RCM Pods.
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-[#C5C9D3] max-w-2xl">
                Co-founded by{' '}
                <strong className="text-[#F4F1EA] font-semibold">
                  five veteran US healthcare RCM specialists
                </strong>{' '}
                with{' '}
                <strong className="text-[#DFB874] font-semibold">
                  25+ years of combined experience
                </strong>{' '}
                across eligibility, prior authorizations, clean claims, denial appeals,
                and 835 ERA payment posting.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToAuditWithContext('Complimentary 48-Hr RCM Audit')}
                  className="px-6 py-3.5 rounded-full bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-bold text-sm sm:text-base shadow-xl shadow-[#B58A45]/20 inline-flex items-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <span>Schedule Free RCM Audit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="#pricing"
                  className="px-6 py-3.5 rounded-full bg-[#172D4D] hover:bg-[#1E3961] text-[#F4F1EA] border border-[#27446E] hover:border-[#B58A45]/60 font-semibold text-sm sm:text-base transition-all"
                >
                  View Retainer Plans
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-5 border-t border-[#27446E]/80 max-w-xl">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#DFB874]">
                    25+ Yrs
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#9AA6B8] mt-1">
                    COMBINED RCM EXP
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#F4F1EA]">
                    Up to 68%
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#9AA6B8] mt-1">
                    OVERHEAD SAVINGS
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-[#DFB874]">
                    100% BAA
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-[#9AA6B8] mt-1">
                    HIPAA COMPLIANT
                  </div>
                </div>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#9AA6B8]">
                <span className="text-[#DFB874] uppercase tracking-wider">
                  EHR &amp; Clearinghouse Ready:
                </span>
                <span>Athenahealth • Tebra • eCW • AdvancedMD • Availity • Waystar</span>
              </div>
            </div>

            {/* Right Column: Pamela Peeking Photo (Seamless Navy & Cyan Backdrop) */}
            <div className="lg:col-span-5 relative w-full h-[430px] sm:h-[490px] flex items-center justify-center overflow-hidden rounded-3xl border border-[#27446E] bg-gradient-to-br from-[#172D4D] via-[#13294B] to-[#0B1626] shadow-2xl group">
              {/* Ambient Healthcare Cyan & Gold Aura Behind Pamela */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 65% 42%, rgba(56, 189, 248, 0.34), transparent 58%), radial-gradient(circle at 82% 78%, rgba(223, 184, 116, 0.18), transparent 50%)',
                }}
              />

              {/* Subtle Clinical Grid Pattern */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(56, 189, 248, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.25) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />

              {/* Glowing Cyan Divider Edge that Pamela Grips */}
              <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-cyan-300 via-sky-400 to-blue-600 shadow-[0_0_20px_#38bdf8] z-20" />

              {/* Pamela's Image (mix-blend-multiply removes the white background cleanly) */}
              <img
                src="/team/pamela-hero-peek.jpg"
                alt="Co-Founder Pamela Capia"
                className="relative z-10 w-[124%] max-w-none h-full object-cover object-[86%_top] mix-blend-multiply contrast-105 pointer-events-none transition-transform duration-300 group-hover:scale-[1.02]"
              />

              {/* Subtle Bottom Fade to Anchor into Navy Canvas */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0B1626] via-[#0B1626]/60 to-transparent z-20 pointer-events-none" />
            </div>
          </div>

          {/* =================================================================
              HERO INTERACTIVE FOUNDING TEAM BAR
              ================================================================= */}
          <div className="mt-14 rounded-2xl bg-[#172D4D]/95 border border-[#27446E] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 shadow-xl">
            <div className="shrink-0">
              <div className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-[#0B1626] border border-[#B58A45]/45 text-[#DFB874]">
                <span>5 CO-FOUNDERS LEADERSHIP</span>
              </div>
              <h2 className="text-sm sm:text-base font-bold text-[#F4F1EA] mt-1">
                {COMPANY.name} Founding Team
              </h2>
              <p className="text-[11px] text-[#9AA6B8]">
                Click any co-founder to inspect credentials
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 flex-1">
              {CO_FOUNDERS.map((founder, idx) => (
                <button
                  key={founder.id}
                  type="button"
                  onClick={() => openFounderModal(idx)}
                  className="group text-left flex items-center gap-2.5 rounded-xl border border-[#27446E] hover:border-[#B58A45] bg-[#0B1626]/90 hover:bg-[#0E1C30] px-3 py-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-sm"
                >
                  <FounderAvatar
                    founder={founder}
                    sizeClass="w-10 h-10 rounded-full"
                    borderClass="border border-[#B58A45]/50 group-hover:border-[#DFB874]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-[#F4F1EA] group-hover:text-[#DFB874] truncate transition-colors">
                      {founder.name}
                    </div>
                    <div className="text-[10px] text-[#9AA6B8] truncate">
                      {founder.shortRole}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <a
              href="#founders"
              className="px-4 py-2.5 rounded-xl bg-[#B58A45]/15 hover:bg-[#B58A45] text-[#DFB874] hover:text-[#0B1626] border border-[#B58A45]/50 text-xs font-bold text-center transition-all shrink-0"
            >
              View All Profiles →
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          RELOCATED BALANCED EXECUTIVE SCORECARD SECTION
          ===================================================================== */}
      <section className="py-16 bg-[#0B1626] border-t border-[#27446E]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#DFB874]">
                OPERATIONAL EXCELLENCE
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA]">
                Pod Performance &amp; SLA Snapshot.
              </h2>
              <p className="text-sm sm:text-base text-[#C5C9D3] leading-relaxed">
                Every active veteran RCM pod operates within strictly audited SLAs,
                zero single-point failure redundancy, and full HIPAA compliance.
              </p>
              <div className="space-y-2.5 pt-2 text-xs sm:text-sm text-[#C5C9D3]">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DFB874] shrink-0" />
                  <span>Pre-submission CPT/ICD-10 &amp; payer modifier scrubbing</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DFB874] shrink-0" />
                  <span>Synced to US clinic timezones with daily KPI scorecards</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#172D4D] border border-[#27446E] p-5 sm:p-6 shadow-2xl space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#27446E]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#B58A45]" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#DFB874]/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#27446E]" />
                  </div>
                  <span className="font-mono text-[11px] text-[#C5C9D3] truncate">
                    rcm-operations-scorecard.live
                  </span>
                  <span className="font-mono text-[10px] px-2.5 py-0.5 rounded-full bg-[#0B1626] border border-[#27446E] text-[#DFB874]">
                    US TIMEZONE SYNC
                  </span>
                </div>

                <div className="rounded-2xl bg-[#0E1C30] border border-[#27446E] p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#C5C9D3]">
                      First-Pass Claim Acceptance
                    </span>
                    <span className="font-mono font-bold text-[#DFB874]">
                      +14.2% vs Avg
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-[#0B1626] overflow-hidden p-0.5 border border-[#27446E]">
                    <div
                      className="h-full rounded-full w-[95%]"
                      style={{
                        background:
                          'linear-gradient(90deg, #8A652B 0%, #B58A45 55%, #DFB874 100%)',
                      }}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-2xl bg-[#0E1C30] border border-[#27446E] p-3 text-center">
                    <div className="text-sm sm:text-base font-bold text-[#F4F1EA]">
                      &lt; 24 hrs
                    </div>
                    <div className="text-[11px] text-[#9AA6B8] mt-0.5">
                      VOB Turnaround
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#0E1C30] border border-[#27446E] p-3 text-center">
                    <div className="text-sm sm:text-base font-bold text-[#F4F1EA]">
                      Zero
                    </div>
                    <div className="text-[11px] text-[#9AA6B8] mt-0.5">
                      Single-Point Failure
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#0E1C30] border border-[#27446E] p-3 text-center">
                    <div className="text-sm sm:text-base font-bold text-[#F4F1EA]">
                      30-Day
                    </div>
                    <div className="text-[11px] text-[#9AA6B8] mt-0.5">
                      Flexible Pilot
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-[#0E1C30] border border-[#27446E] p-4">
                    <div className="text-2xl font-extrabold text-[#DFB874]">98.4%</div>
                    <div className="text-xs font-bold text-[#F4F1EA] mt-1">
                      Clean Claim Rate
                    </div>
                    <p className="text-[11px] text-[#9AA6B8] mt-1">
                      Pre-submission modifier &amp; CARC/payer scrubbing
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#0E1C30] border border-[#27446E] p-4">
                    <div className="text-xs font-bold text-[#F4F1EA] flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-[#DFB874]" />
                      <span>HIPAA &amp; BAA Ready</span>
                    </div>
                    <p className="text-[11px] text-[#9AA6B8] mt-2">
                      Zero local PHI downloads, encrypted VDI &amp; full audit logs
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          END-TO-END RCM SERVICES GRID (6 CORE SERVICES)
          ===================================================================== */}
      <section id="services" className="py-20 bg-[#0E1C30] border-t border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#DFB874] mb-2">
                END-TO-END REVENUE CYCLE EXECUTION
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA]">
                Specialized US Medical Billing Pods Built for Clean Reimbursements.
              </h2>
              <p className="text-sm sm:text-base text-[#C5C9D3] mt-3">
                Experienced across Athenahealth, Tebra (Kareo), eClinicalWorks,
                AdvancedMD, DrChrono, NextGen, Availity, Waystar, and Office Ally.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#172D4D] border border-[#B58A45]/40 text-xs font-mono text-[#DFB874] shrink-0 self-start md:self-auto">
              <Stethoscope className="w-4 h-4" />
              <span>Multi-Specialty US Provider Support</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const IconComponent = service.icon;
              return (
                <div
                  key={service.code}
                  className="rounded-2xl bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45]/60 p-6 flex flex-col justify-between space-y-5 transition-all duration-200 hover:-translate-y-1 shadow-lg shadow-black/25"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-[#DFB874]">
                        {service.code}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#0B1626] border border-[#B58A45]/40 flex items-center justify-center text-[#DFB874]">
                        <IconComponent className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#F4F1EA]">{service.title}</h3>
                    <p className="text-sm text-[#C5C9D3] leading-relaxed">
                      {service.desc}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#27446E] flex items-center justify-between text-xs font-mono">
                    <span className="text-[#9AA6B8]">Target Benchmark</span>
                    <span className="text-[#DFB874] font-semibold">{service.metrics}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          TRANSPARENT MONTHLY RETAINER PRICING PLANS (INTERACTIVE SELECTION)
          ===================================================================== */}
      <section id="pricing" className="py-20 bg-[#0B1626] border-t border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#DFB874] mb-2">
              PREDICTABLE FLAT-RATE RETAINERS
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA]">
              Keep 100% of Your Collections—Zero Percentage-of-Revenue Fees.
            </h2>
            <p className="text-sm sm:text-base text-[#C5C9D3] mt-3">
              Traditional US billing agencies take 6%–8% of your collections. Our flat
              monthly specialist retainers save clinics up to 68% vs. in-house payroll
              taxes, benefits, and turnover. Click any pod card to highlight it and sync
              your audit inquiry.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan, idx) => {
              const isSelected = selectedPodIndex === idx;

              return (
                <div
                  key={plan.name}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedPodIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedPodIndex(idx);
                    }
                  }}
                  className={`rounded-2xl bg-[#172D4D] p-7 flex flex-col justify-between space-y-6 transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B58A45] ${
                    isSelected
                      ? 'border-2 border-[#B58A45] shadow-2xl shadow-[#B58A45]/15 -translate-y-1'
                      : 'border border-[#27446E] hover:border-[#B58A45]/60 shadow-lg shadow-black/30 hover:-translate-y-0.5'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-wider font-semibold ${
                          isSelected ? 'text-[#DFB874]' : 'text-[#9AA6B8]'
                        }`}
                      >
                        {plan.tier}
                      </span>
                      {isSelected && (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#B58A45] text-[#0B1626] font-mono text-[10px] font-extrabold uppercase shrink-0">
                          {plan.badgeLabel}
                        </span>
                      )}
                    </div>

                    <h3 className="text-xl font-bold text-[#F4F1EA]">{plan.name}</h3>

                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span
                        className={`text-3xl sm:text-4xl font-extrabold ${
                          isSelected ? 'text-[#DFB874]' : 'text-[#F4F1EA]'
                        }`}
                      >
                        {plan.price}
                      </span>
                      <span className="text-xs text-[#9AA6B8]">{plan.unit}</span>
                    </div>

                    <p className="text-sm text-[#C5C9D3] leading-relaxed">
                      {plan.subtitle}
                    </p>

                    <ul className="space-y-2.5 pt-4 border-t border-[#27446E] text-sm text-[#C5C9D3]">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-[#DFB874] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPodIndex(idx);
                      scrollToAuditWithContext(`${plan.name} (${plan.price})`);
                    }}
                    className={`w-full py-3.5 px-5 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] shadow-lg shadow-[#B58A45]/20'
                        : 'bg-[#0B1626] hover:bg-[#0E1C30] text-[#F4F1EA] border border-[#27446E] hover:border-[#B58A45]'
                    }`}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>

          {selectedPod && (
            <div className="mt-6 rounded-2xl bg-[#172D4D]/80 border border-[#B58A45]/40 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#DFB874]">
                  ACTIVE POD FOCUS: {selectedPod.name} ({selectedPod.price})
                </div>
                <p className="text-xs sm:text-sm text-[#C5C9D3]">
                  {selectedPod.summaryNote}
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  scrollToAuditWithContext(`${selectedPod.name} (${selectedPod.price})`)
                }
                className="px-4 py-2.5 rounded-xl bg-[#B58A45]/15 hover:bg-[#B58A45] text-[#DFB874] hover:text-[#0B1626] border border-[#B58A45]/50 text-xs font-bold inline-flex items-center justify-center gap-2 transition-all shrink-0 cursor-pointer"
              >
                <span>Use This Pod in Audit Form</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          HIPAA & BAA SECURITY ARCHITECTURE SECTION
          ===================================================================== */}
      <section id="security" className="py-20 bg-[#0E1C30] border-t border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#172D4D] border border-[#B58A45]/45 text-[11px] font-mono uppercase tracking-wider text-[#DFB874]">
                <Lock className="w-3.5 h-3.5" />
                <span>ZERO-COMPROMISE PHI SAFEGUARDS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA]">
                100% HIPAA Compliant &amp; BAA Protected Operations.
              </h2>
              <p className="text-sm sm:text-base text-[#C5C9D3] leading-relaxed">
                Every VeriClaim specialist works strictly inside your clinic’s encrypted
                EHR/VDI environment—never downloading or storing Protected Health
                Information (PHI) on local drives.
              </p>
              <button
                type="button"
                onClick={() =>
                  scrollToAuditWithContext('HIPAA BAA & Security Architecture Review')
                }
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#172D4D] hover:bg-[#1E3961] border border-[#B58A45]/50 text-[#DFB874] text-xs sm:text-sm font-bold transition-all cursor-pointer"
              >
                <span>Request Signed BAA &amp; Security Packet</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-[#172D4D] border border-[#27446E] p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0B1626] border border-[#B58A45]/40 flex items-center justify-center text-[#DFB874]">
                  <FileCheck2 className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#F4F1EA]">
                  Executed Business Associate Agreement
                </h3>
                <p className="text-xs sm:text-sm text-[#C5C9D3] leading-relaxed">
                  Full federal HIPAA Business Associate Agreement (BAA) executed prior to
                  pilot onboarding or system credentialing.
                </p>
              </div>

              <div className="rounded-2xl bg-[#172D4D] border border-[#27446E] p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0B1626] border border-[#B58A45]/40 flex items-center justify-center text-[#DFB874]">
                  <Server className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#F4F1EA]">
                  Zero Local PHI Storage Policy
                </h3>
                <p className="text-xs sm:text-sm text-[#C5C9D3] leading-relaxed">
                  All claim scrubbing, VOB, and ERA posting happen inside your cloud EHR or
                  remote desktop with disabled local clipboard/printing.
                </p>
              </div>

              <div className="rounded-2xl bg-[#172D4D] border border-[#27446E] p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0B1626] border border-[#B58A45]/40 flex items-center justify-center text-[#DFB874]">
                  <KeyRound className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#F4F1EA]">
                  Encrypted VPN, MFA &amp; Role-Based Access
                </h3>
                <p className="text-xs sm:text-sm text-[#C5C9D3] leading-relaxed">
                  Dedicated static IP/VPN whitelisting, mandatory multi-factor
                  authentication, and individual user audit trails per specialist.
                </p>
              </div>

              <div className="rounded-2xl bg-[#172D4D] border border-[#27446E] p-5 space-y-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0B1626] border border-[#B58A45]/40 flex items-center justify-center text-[#DFB874]">
                  <Award className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-[#F4F1EA]">
                  Annual HIPAA &amp; Cybersecurity Certification
                </h3>
                <p className="text-xs sm:text-sm text-[#C5C9D3] leading-relaxed">
                  Every co-founder and billing specialist completes verified annual HIPAA
                  Privacy, Security, and phishing-defense compliance testing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FIVE CO-FOUNDERS LEADERSHIP & INTERACTIVE POPUP CARDS
          ===================================================================== */}
      <section id="founders" className="py-20 bg-[#0B1626] border-t border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#DFB874] mb-2">
                MEET THE FOUNDING PARTNERS
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA]">
                Five Co-Founders. Direct Accountability.
              </h2>
              <p className="text-sm sm:text-base text-[#C5C9D3] mt-3">
                Click any co-founder card below to expand their full US healthcare track
                record, core RCM specialties, and operational responsibilities.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#172D4D] border border-[#B58A45]/45 text-xs font-mono text-[#DFB874] shrink-0 self-start md:self-auto">
              <Eye className="w-4 h-4" />
              <span>Click any card to expand full bio</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CO_FOUNDERS.map((founder, idx) => (
              <article
                key={founder.id}
                role="button"
                tabIndex={0}
                onClick={() => openFounderModal(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openFounderModal(idx);
                  }
                }}
                aria-label={`View full executive profile for ${founder.name}`}
                className="group rounded-2xl bg-[#172D4D] border border-[#27446E] hover:border-[#B58A45] p-6 flex flex-col justify-between space-y-5 transition-all duration-250 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#B58A45]/15 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#B58A45]"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <FounderAvatar
                      founder={founder}
                      sizeClass="w-16 h-16 rounded-2xl"
                      borderClass="border-2 border-[#B58A45]/45 group-hover:border-[#DFB874]"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-extrabold text-[#F4F1EA] group-hover:text-[#DFB874] truncate transition-colors">
                        {founder.name}
                      </h3>
                      <div className="text-xs font-semibold text-[#DFB874] leading-snug mt-0.5">
                        {founder.role}
                      </div>
                    </div>
                  </div>

                  <div className="inline-block px-3 py-1 rounded-lg bg-[#0B1626] border border-[#B58A45]/40 text-[11px] font-mono text-[#DFB874]">
                    {founder.badge}
                  </div>

                  <p className="text-sm text-[#C5C9D3] leading-relaxed">
                    {founder.shortBio}
                  </p>

                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#DFB874] group-hover:translate-x-1 transition-transform">
                    <Eye className="w-3.5 h-3.5" />
                    <span>Click to view full RCM profile &amp; specialties →</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#27446E]">
                  {founder.portfolioUrl ? (
                    <a
                      href={founder.portfolioUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#B58A45]/20 hover:bg-[#B58A45] text-[#F4F1EA] hover:text-[#0B1626] border border-[#B58A45]/55 text-xs font-bold inline-flex items-center justify-center gap-2 transition-all"
                    >
                      <span>{founder.portfolioLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="w-full py-2.5 px-4 rounded-xl bg-[#0B1626]/80 border border-[#27446E] text-xs font-mono flex items-center justify-between text-[#9AA6B8]">
                      <span className="inline-flex items-center gap-1.5 text-[#C5C9D3]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB874]" />
                        Verified Co-Founder Lead
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-[#DFB874]/80">
                        EXPAND BIO ↗
                      </span>
                    </div>
                  )}
                </div>
              </article>
            ))}

            {/* 6th Card: Collective Co-Founder Guarantee */}
            <div className="rounded-2xl bg-gradient-to-br from-[#172D4D] via-[#132642] to-[#0E1C30] border-2 border-[#B58A45]/45 p-6 flex flex-col justify-between space-y-5 shadow-xl">
              <div className="space-y-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#B58A45]/20 border border-[#B58A45]/60 flex items-center justify-center text-[#DFB874]">
                  <Users className="w-6 h-6" />
                </div>
                <div className="font-mono text-[11px] uppercase tracking-widest text-[#DFB874]">
                  CO-FOUNDER LED PODS
                </div>
                <h3 className="text-xl font-extrabold text-[#F4F1EA]">
                  Zero Junior Handoffs. Direct Partner Oversight.
                </h3>
                <p className="text-sm text-[#C5C9D3] leading-relaxed">
                  Unlike massive offshore call centers where your account is handed to
                  untrained generalists, every VeriClaim clinic pod is directly audited and
                  supervised by our five founding partners.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  scrollToAuditWithContext('Direct Co-Founder Discovery & RCM Audit')
                }
                className="w-full py-3 px-4 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-all"
              >
                <span>Book Discovery Call with Our Founders</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          FREE RCM AUDIT LEAD CAPTURE FORM SECTION (#audit)
          ===================================================================== */}
      <section id="audit" className="py-20 bg-[#0E1C30] border-t border-[#27446E]/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#DFB874]">
                COMPLIMENTARY 48-HOUR PRACTICE AUDIT
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F4F1EA]">
                Uncover Hidden Claim Leakage &amp; Payroll Savings.
              </h2>
              <p className="text-sm sm:text-base text-[#C5C9D3] leading-relaxed">
                Share your current EHR setup and billing pain points. Our co-founders will
                review your request and prepare a tailored RCM workflow &amp; cost-savings
                roadmap within one business day.
              </p>

              <div className="space-y-3 pt-2">
                <div className="flex items-start gap-3 rounded-xl bg-[#172D4D] border border-[#27446E] p-4">
                  <Clock className="w-5 h-5 text-[#DFB874] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[#F4F1EA]">
                      30-Day No-Lock-In Pilot Option
                    </div>
                    <p className="text-xs text-[#C5C9D3] mt-0.5">
                      Validate our turnaround speed, QA accuracy, and communication before
                      any long-term commitment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl bg-[#172D4D] border border-[#27446E] p-4">
                  <Building2 className="w-5 h-5 text-[#DFB874] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[#F4F1EA]">
                      Built for Clinics &amp; US Billing Companies
                    </div>
                    <p className="text-xs text-[#C5C9D3] mt-0.5">
                      Direct support for private practices, behavioral health, specialty
                      groups, and white-label RCM agencies.
                    </p>
                  </div>
                </div>
              </div>

              {CALENDAR_BOOKING_URL && (
                <div className="pt-2">
                  <a
                    href={CALENDAR_BOOKING_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#172D4D] hover:bg-[#1E3961] border border-[#B58A45]/55 text-[#DFB874] text-xs sm:text-sm font-bold transition-all"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Prefer a Live Slot? Open Discovery Calendar</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-3xl bg-[#172D4D] border border-[#27446E] p-6 sm:p-8 shadow-2xl">
                {auditSubmitted ? (
                  <div className="py-8 text-center space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#B58A45]/20 border border-[#B58A45] flex items-center justify-center text-[#DFB874] mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#F4F1EA]">
                      RCM Audit Request Received
                    </h3>
                    <p className="text-sm text-[#C5C9D3] max-w-md mx-auto leading-relaxed">
                      Thank you,{' '}
                      <strong className="text-[#F4F1EA]">{auditForm.fullName}</strong>!
                      Your audit request for{' '}
                      <strong className="text-[#DFB874]">{auditForm.clinicName}</strong>{' '}
                      ({auditForm.preferredPlan}) has been sent, and our team will reach
                      out to{' '}
                      <strong className="text-[#F4F1EA]">{auditForm.workEmail}</strong>{' '}
                      within 1 business day.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {CALENDAR_BOOKING_URL && (
                        <a
                          href={CALENDAR_BOOKING_URL}
                          target="_blank"
                          rel="noreferrer"
                          className="px-5 py-2.5 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] text-xs font-bold inline-flex items-center gap-2"
                        >
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Pick a Call Time Now</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={resetAuditForm}
                        className="px-5 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] text-xs font-semibold text-[#DFB874] hover:border-[#B58A45] cursor-pointer"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleAuditSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#F4F1EA] mb-1.5">
                          Your Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={auditForm.fullName}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, fullName: e.target.value })
                          }
                          placeholder="Dr. Michael Carter / Practice Admin"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] focus:border-[#B58A45] text-sm text-[#F4F1EA] placeholder-[#9AA6B8]/60 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#F4F1EA] mb-1.5">
                          Clinic or Billing Company Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={auditForm.clinicName}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, clinicName: e.target.value })
                          }
                          placeholder="Apex Orthopedic & Spine Clinic"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] focus:border-[#B58A45] text-sm text-[#F4F1EA] placeholder-[#9AA6B8]/60 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#F4F1EA] mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={auditForm.workEmail}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, workEmail: e.target.value })
                          }
                          placeholder="director@apexclinic.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] focus:border-[#B58A45] text-sm text-[#F4F1EA] placeholder-[#9AA6B8]/60 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#F4F1EA] mb-1.5">
                          Primary EHR / Clearinghouse
                        </label>
                        <input
                          type="text"
                          value={auditForm.ehrSystem}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, ehrSystem: e.target.value })
                          }
                          placeholder="Athenahealth, Tebra, eCW, Waystar..."
                          className="w-full px-4 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] focus:border-[#B58A45] text-sm text-[#F4F1EA] placeholder-[#9AA6B8]/60 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#F4F1EA] mb-1.5">
                          Estimated Monthly Claim Volume
                        </label>
                        <select
                          value={auditForm.monthlyVolume}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, monthlyVolume: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] focus:border-[#B58A45] text-sm text-[#F4F1EA] focus:outline-none"
                        >
                          <option>Under 500 Claims / Mo</option>
                          <option>500 – 2,000 Claims / Mo</option>
                          <option>2,000 – 5,000 Claims / Mo</option>
                          <option>5,000+ Claims / Multi-Location</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-[#F4F1EA] mb-1.5">
                          Partnership Interest / Selected Focus
                        </label>
                        <input
                          type="text"
                          value={auditForm.preferredPlan}
                          onChange={(e) =>
                            setAuditForm({ ...auditForm, preferredPlan: e.target.value })
                          }
                          className="w-full px-4 py-2.5 rounded-xl bg-[#0B1626] border border-[#B58A45]/50 focus:border-[#B58A45] text-sm font-medium text-[#DFB874] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#F4F1EA] mb-1.5">
                        Key RCM Bottlenecks (Eligibility, Prior Auths, Aging AR, Denials)
                      </label>
                      <textarea
                        rows={3}
                        value={auditForm.notes}
                        onChange={(e) =>
                          setAuditForm({ ...auditForm, notes: e.target.value })
                        }
                        placeholder="Tell us about your specialty, current denial trends, or staffing goals... (Please do not include patient PHI)"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#0B1626] border border-[#27446E] focus:border-[#B58A45] text-sm text-[#F4F1EA] placeholder-[#9AA6B8]/60 focus:outline-none"
                      />
                    </div>

                    {auditError && (
                      <div
                        role="alert"
                        className="rounded-xl bg-[#0B1626] border border-[#B58A45]/70 px-4 py-3 text-xs text-[#DFB874]"
                      >
                        {auditError}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmittingAudit}
                      className="w-full py-3.5 px-6 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] disabled:opacity-60 disabled:cursor-not-allowed text-[#0B1626] font-extrabold text-sm sm:text-base shadow-xl shadow-[#B58A45]/20 inline-flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>
                        {isSubmittingAudit
                          ? 'Sending Audit Request...'
                          : 'Schedule My Free RCM Audit'}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          EXECUTIVE FOOTER
          ===================================================================== */}
      <footer className="py-12 bg-[#0B1626] border-t border-[#27446E]/80 text-xs text-[#9AA6B8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#172D4D] border border-[#B58A45] flex items-center justify-center font-extrabold text-[11px] text-[#F4F1EA]">
              VC
            </div>
            <div>
              <span className="font-bold text-[#F4F1EA]">
                {COMPANY.name} {COMPANY.subname}
              </span>{' '}
              — {COMPANY.tagline}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href={`mailto:${COMPANY.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[#DFB874] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#DFB874]" />
              <span>{COMPANY.email}</span>
            </a>
            <span className="text-[#27446E]">•</span>
            <span>HIPAA &amp; BAA Compliant</span>
          </div>
        </div>
      </footer>

      {/* =====================================================================
          ANIMATED CO-FOUNDER EXECUTIVE POPUP MODAL
          ===================================================================== */}
      {selectedFounder && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeFounderModal();
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="founder-modal-title"
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#060D17]/80 backdrop-blur-md transition-opacity duration-200 ${
            isModalVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className={`relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#172D4D] border-2 border-[#B58A45]/65 shadow-2xl shadow-black/80 p-6 sm:p-8 space-y-6 transition-all duration-200 ${
              isModalVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-3'
            }`}
          >
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#27446E]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0B1626] border border-[#B58A45]/45 text-[11px] font-mono text-[#DFB874]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>
                  VERIFIED CO-FOUNDER ({selectedFounderIndex + 1} OF {CO_FOUNDERS.length})
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={showPrevFounder}
                  title="Previous Co-Founder (Left Arrow)"
                  aria-label="Previous Co-Founder"
                  className="p-2 rounded-xl bg-[#0B1626] hover:bg-[#0E1C30] border border-[#27446E] hover:border-[#B58A45] text-[#F4F1EA] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={showNextFounder}
                  title="Next Co-Founder (Right Arrow)"
                  aria-label="Next Co-Founder"
                  className="p-2 rounded-xl bg-[#0B1626] hover:bg-[#0E1C30] border border-[#27446E] hover:border-[#B58A45] text-[#F4F1EA] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={closeFounderModal}
                  title="Close Profile (ESC)"
                  aria-label="Close modal"
                  className="p-2 rounded-xl bg-[#0B1626] hover:bg-[#B58A45] border border-[#27446E] hover:border-[#B58A45] text-[#F4F1EA] hover:text-[#0B1626] transition-colors cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-5">
              <FounderAvatar
                founder={selectedFounder}
                sizeClass="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl"
                borderClass="border-2 border-[#B58A45] shadow-xl"
              />

              <div className="space-y-2.5 flex-1">
                <h3
                  id="founder-modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-[#F4F1EA] tracking-tight"
                >
                  {selectedFounder.name}
                </h3>
                <div className="text-sm font-bold text-[#DFB874]">
                  {selectedFounder.role}
                </div>
                <div className="inline-block px-3.5 py-1 rounded-lg bg-[#0B1626] border border-[#B58A45]/50 text-xs font-mono text-[#DFB874]">
                  {selectedFounder.badge}
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0E1C30] border border-[#27446E] p-4 sm:p-5 space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#DFB874]">
                US HEALTHCARE TRACK RECORD
              </div>
              <p className="text-sm text-[#F4F1EA]/90 leading-relaxed">
                {selectedFounder.extendedBio}
              </p>
              {selectedFounder.signatureEdge && (
                <div className="pt-2 border-t border-[#27446E]/80 text-xs text-[#DFB874] font-medium">
                  Signature Impact: {selectedFounder.signatureEdge}
                </div>
              )}
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#9AA6B8]">
                CORE RCM SPECIALTIES
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedFounder.specialties.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-xl bg-[#0B1626] border border-[#B58A45]/40 text-xs font-semibold text-[#F4F1EA]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#9AA6B8]">
                KEY OPERATIONAL RESPONSIBILITIES FOR CLIENT CLINICS
              </div>
              <ul className="space-y-2.5">
                {selectedFounder.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-[#C5C9D3] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#DFB874] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#27446E] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {selectedFounder.portfolioUrl ? (
                <a
                  href={selectedFounder.portfolioUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-3 px-4 rounded-xl bg-[#0B1626] hover:bg-[#0E1C30] text-[#DFB874] border border-[#B58A45]/60 text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-all"
                >
                  <span>{selectedFounder.portfolioLabel}</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="flex-1 py-3 px-4 rounded-xl bg-[#0B1626]/80 border border-[#27446E] text-xs font-mono text-[#C5C9D3] inline-flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#DFB874]" />
                  <span>Verified Co-Founder Lead • Portfolio Launching Soon</span>
                </div>
              )}

              <button
                type="button"
                onClick={() =>
                  scrollToAuditWithContext(
                    `RCM Audit Consultation with ${selectedFounder.name}`
                  )
                }
                className="flex-1 py-3 px-5 rounded-xl bg-[#B58A45] hover:bg-[#C89B52] text-[#0B1626] font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-[#B58A45]/25 transition-all cursor-pointer"
              >
                <span>Book RCM Audit with {selectedFounder.firstName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}