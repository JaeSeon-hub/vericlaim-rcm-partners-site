import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ExternalLink,
  Calendar,
  FileCheck2,
  Lock,
  Sparkles,
  Users,
  Activity,
  Clock,
  DollarSign,
  Stethoscope,
  Building2,
  X,
  Send,
  Layers,
  BadgeCheck,
  PhoneCall,
  Mail,
  Globe,
} from 'lucide-react';

// ============================================================================
// VERICLAIM RCM PARTNERS — CENTRAL AGENCY CONFIGURATION
// ============================================================================
const COMPANY = {
  name: 'VeriClaim',
  suffix: 'RCM Partners',
  tagline:
    'US Healthcare Revenue Cycle Management & Dedicated Medical Virtual Assistants',
  email: 'hello@vericlaimrcm.com', // Update with your shared agency email
  web3FormsKey: 'YOUR_WEB3FORMS_ACCESS_KEY', // Get free key at web3forms.com
  meetingLink: 'https://zoom.us/j/YOUR_MEETING_ID', // Update with your Zoom or Google Meet URL
  hoursCoverage: 'EST / CST / PST Aligned',
};

const CO_FOUNDERS = [
  {
    name: 'Jayson Abrio',
    initials: 'JA',
    image: "/team/jayson.jpg", // Add this line for each co-founder
    role: 'Co-Founder • Business Lead & Client Relations',
    experience: '6+ Yrs US Healthcare & RCM Leadership',
    strength:
      'Team Lead & SME across US Healthcare Provider RCM, end-to-end claims ownership, client onboarding, and account strategy.',
    portfolioUrl: 'https://jayson-abrio-rcm.vercel.app',
    accent: 'teal',
  },
  {
    name: 'Pamela Capia',
    initials: 'PC',
    image: "/team/pamela.jpg", // Add this line for each co-founder
    role: 'Co-Founder • Eligibility & Training Lead',
    experience: '14+ Yrs US Payer, Optum PBM & Billing',
    strength:
      'Former Optum internal trainer & senior medical biller specializing in eligibility verification, prior auths, and specialist onboarding.',
    portfolioUrl: 'https://pamela-capia-rcm.netlify.app',
    accent: 'amber',
  },
  {
    name: 'Jhan Raphael Libay',
    initials: 'JL',
    image: "/team/jhan.jpg", // Add this line for each co-founder
    role: 'Co-Founder • Operations & Quality Lead',
    experience: 'Healthcare SME & Quality Assurance',
    strength:
      'Leads internal QA audits, complex claim escalations, SOP documentation, and first-pass accuracy controls across all client pods.',
    portfolioUrl: null,
    accent: 'teal',
  },
  {
    name: 'Mark Aguilar',
    initials: 'MA',
    image: "/team/mark.jpg", // Add this line for each co-founder
    role: 'Co-Founder • Claims & Reconciliation Lead',
    experience: 'US Medical Claims & Payment Posting',
    strength:
      'Specializes in clean claim scrubbing, EOB/ERA payment posting, ledger reconciliation, and payer variance resolution.',
    portfolioUrl: null,
    accent: 'teal',
  },
  {
    name: 'Ray Rendel Serrano',
    initials: 'RS',
    image: "/team/ray.jpg", // Add this line for each co-founder
    role: 'Co-Founder • Claims Processing & Denial Lead',
    experience: 'Claims Execution & CARC Denial Disputes',
    strength:
      'Drives first-time-right claim submission, denial root-cause appeals, and rapid payer follow-up to accelerate reimbursements.',
    portfolioUrl: null,
    accent: 'teal',
  },
];

const SERVICES = [
  {
    title: 'Medical Claims Processing & Scrubbing',
    badge: 'Core RCM',
    description:
      'End-to-end CMS-1500 / UB-04 claim preparation, modifier validation, clearinghouse error resolution, and timely payer submission.',
    highlights: [
      '98.4% First-Pass Clean Claim Rate',
      'Clearinghouse Rejection Fixes',
      'Secondary & Tertiary Billing',
    ],
  },
  {
    title: 'Eligibility & Prior Authorization',
    badge: 'Front-End Protection',
    description:
      'Real-time insurance verification, deductible/copay breakdowns, and proactive clinical prior authorizations before patient visits.',
    highlights: [
      '24–48 Hr Pre-Visit Verification',
      'Availity, NaviNet & Payer Portals',
      'Zero-Surprise Benefit Summaries',
    ],
  },
  {
    title: 'Denial Management & CARC Appeals',
    badge: 'A/R Recovery',
    description:
      'Systematic root-cause analysis of denied or underpaid claims, payer call follow-ups, corrected claims, and formal appeal packets.',
    highlights: [
      'Aging A/R 30/60/90+ Recovery',
      'CARC / RARC Code Resolution',
      'Payer Escalation Tracking',
    ],
  },
  {
    title: 'ERA / EOB Payment Posting & Reconciliation',
    badge: 'Financial Accuracy',
    description:
      'Accurate line-item posting of electronic remittance advice (EDI 835), Payspan/Optum Pay deposits, and daily bank-to-EHR balancing.',
    highlights: [
      'EDI 835 & Payspan Reconciliation',
      'Contractual Adjustment Audits',
      'Patient Balance Validation',
    ],
  },
  {
    title: 'Clinical & Healthcare Admin Support',
    badge: 'Practice Operations',
    description:
      'Dedicated remote medical administrative support for patient scheduling, eFax/medical records indexing, and provider credentialing prep.',
    highlights: [
      'HIPAA-Compliant Inbox & eFax',
      'Medical Records Coordination',
      'EHR Chart Prep & Intake',
    ],
  },
  {
    title: 'Multi-Specialist Overflow Pods',
    badge: 'Scale Ready',
    description:
      'Dedicated 2-to-5 specialist teams managed by our Co-Founder QA Lead for billing companies, multi-provider clinics, and telehealth groups.',
    highlights: [
      'Built-In Backup Coverage',
      'Weekly KPI & Clean-Claim Scorecards',
      'Custom Clinic SOP Playbooks',
    ],
  },
];

const PRICING_TIERS = [
  {
    name: 'Fractional RCM Pod',
    subtitle: 'Part-Time Dedicated Support',
    hours: '80 Hours / Month (20 hrs/wk)',
    price: '$950',
    period: '/ month',
    effectiveRate: '~$11.85/hr effective • Save ~60% vs. US in-house',
    featured: false,
    features: [
      '1 Dedicated Veteran Healthcare Specialist',
      'Ideal for Daily Eligibility, Prior Auths, or Claim Scrubbing',
      'Signed HIPAA Business Associate Agreement (BAA)',
      'EST / PST Overlap Hours Guaranteed',
      'Weekly Friday KPI & Productivity Summary',
      '30-Day Initial Pilot Term (No Long Lock-In)',
    ],
  },
  {
    name: 'Full-Time Dedicated Specialist',
    subtitle: 'Most Popular for Growing Clinics',
    hours: '160 Hours / Month (40 hrs/wk)',
    price: '$1,650',
    period: '/ month',
    effectiveRate: '~$10.30/hr effective • Save ~68% vs. US biller',
    featured: true,
    features: [
      '1 Full-Time Dedicated RCM / Billing Specialist',
      'End-to-End Ownership: Eligibility, Claims, Denials & ERA Posting',
      'Co-Founder QA Oversight & Cross-Trained Backup Coverage',
      'Signed HIPAA BAA + Encrypted Workspace Protocol',
      '14-Day Custom Clinic SOP & EHR Onboarding Sprint',
      '30-Day Initial Pilot Term + Priority Support',
    ],
  },
  {
    name: 'Enterprise Clinic Pod',
    subtitle: 'Multi-Seat RCM Operations',
    hours: '320+ Hours / Month (2+ Specialists)',
    price: 'Custom',
    period: 'package',
    effectiveRate: 'Tailored for billing companies & multi-provider groups',
    featured: false,
    features: [
      '2 to 5+ Dedicated Specialists (Claims + Eligibility + Posting)',
      'Dedicated Co-Founder Account & QA Lead Supervision',
      'Backlog A/R Cleanup & High-Volume Overflow Capacity',
      'Custom SLA Turnaround & Daily Ledger Audits',
      'Full HIPAA BAA & Role-Based Access Controls',
      'Volume Retainer Discounts Available',
    ],
  },
];

const PAYERS_AND_TOOLS = [
  'Blue Cross Blue Shield',
  'UnitedHealthcare / Optum',
  'Cigna / Evernorth',
  'Highmark',
  'Magellan Health',
  'Aetna',
  'Availity Essentials',
  'NaviNet',
  'eClinicalWorks',
  'Payspan / Optum Pay',
  'EDI 835 / 837',
  'HIPAA BAA Ready',
];

export default function App() {
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(
    'Full-Time Dedicated Specialist ($1,650/mo)'
  );
  const [formState, setFormState] = useState({
    name: '',
    clinic: '',
    email: '',
    specialty: 'Multi-Provider Medical Practice',
    plan: 'Full-Time Dedicated Specialist ($1,650/mo)',
    notes: '',
  });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | submitting | success | error

  const openAuditWithPlan = (planLabel) => {
    setSelectedPlan(planLabel);
    setFormState((prev) => ({ ...prev, plan: planLabel }));
    setAuditModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setSubmitStatus('submitting');

    // If Web3Forms key is not yet configured, open pre-filled mailto fallback cleanly
    if (
      !COMPANY.web3FormsKey ||
      COMPANY.web3FormsKey === 'YOUR_WEB3FORMS_ACCESS_KEY'
    ) {
      const subject = encodeURIComponent(
        `Free RCM Audit Request — ${formState.clinic || formState.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nPractice / Company: ${formState.clinic}\nEmail: ${formState.email}\nPractice Type: ${formState.specialty}\nInterested Tier: ${formState.plan}\n\nNotes:\n${formState.notes}`
      );
      window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${body}`;
      setSubmitStatus('success');
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: COMPANY.web3FormsKey,
          subject: `New RCM Inquiry from ${formState.clinic || formState.name}`,
          from_name: `${COMPANY.name} ${COMPANY.suffix} Website`,
          ...formState,
        }),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitStatus('success');
      } else {
        setSubmitStatus('error');
      }
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-[#071318] text-slate-100 flex flex-col">
      {/* =========================================================
          TOP NAVIGATION BAR
         ========================================================= */}
      <header className="sticky top-0 z-40 border-b border-teal-500/15 bg-[#071318]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 p-[1.5px] shadow-lg shadow-teal-500/20">
              <div className="w-full h-full rounded-[10px] bg-[#071318] flex items-center justify-center font-extrabold text-sm tracking-tight text-teal-300 group-hover:text-amber-300 transition">
                VC
              </div>
            </div>
            <div className="leading-tight">
              <span className="font-extrabold text-base tracking-tight text-white">
                {COMPANY.name}
              </span>
              <span className="block text-[10px] font-mono uppercase tracking-[0.18em] text-teal-400">
                {COMPANY.suffix}
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-300">
            <a href="#services" className="hover:text-teal-300 transition">
              Services
            </a>
            <a href="#pricing" className="hover:text-teal-300 transition">
              Pricing
            </a>
            <a href="#hipaa" className="hover:text-teal-300 transition">
              HIPAA Security
            </a>
            <a href="#founders" className="hover:text-teal-300 transition">
              Co-Founders
            </a>
          </nav>

          {/* Primary CTA */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => openAuditWithPlan(selectedPlan)}
              className="inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-full bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-[#041014] font-bold text-xs shadow-lg shadow-teal-500/25 transition cursor-pointer"
            >
              Book Free RCM Audit
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================
          HERO SECTION (MATCHING CONCEPT MOCKUP)
         ========================================================= */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-20 lg:pb-24 bg-gradient-to-br from-[#071318] via-[#091B22] to-[#0D262E]">
        {/* Ambient Clinical Teal & Warm Amber Glows */}
        <div className="pointer-events-none absolute -top-24 right-10 w-[520px] h-[520px] rounded-full bg-teal-500/15 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 left-1/4 w-[420px] h-[420px] rounded-full bg-amber-500/10 blur-[120px]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Left Column: Value Proposition */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 text-[11px] font-mono uppercase tracking-[0.16em] text-amber-300">
                <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
                Available for US Clinic & Billing Partnerships
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.08]">
                Accelerating US Practice{' '}
                <span className="font-serif italic font-normal text-teal-300">
                  Revenue Cycles
                </span>{' '}
                with Veteran RCM Specialists.
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Co-founded by{' '}
                <span className="text-white font-semibold">
                  five seasoned US healthcare operations specialists
                </span>{' '}
                with{' '}
                <span className="text-amber-300 font-semibold">
                  25+ years of combined experience
                </span>{' '}
                across eligibility verification, prior authorizations, clean
                claim submission, denial appeals, and ERA payment posting.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  onClick={() => openAuditWithPlan(selectedPlan)}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-[#041014] font-bold text-sm shadow-xl shadow-teal-500/25 transition cursor-pointer"
                >
                  Schedule Free RCM Audit
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#pricing"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-700 bg-slate-900/70 hover:border-teal-400/50 text-slate-200 font-semibold text-sm transition"
                >
                  View Retainer Plans
                </a>
              </div>

              {/* Trust Strip */}
              <div className="grid grid-cols-3 gap-4 pt-4 max-w-lg border-t border-slate-800/80">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-amber-300">
                    25+ Yrs
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Combined RCM Exp
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-teal-300">
                    Up to 68%
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    Overhead Savings
                  </div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-white">
                    100% BAA
                  </div>
                  <div className="text-[11px] font-mono text-slate-400 uppercase tracking-wider">
                    HIPAA Compliant
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Glassmorphic RCM Performance Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-b from-[#0E242C]/90 to-[#08161C]/95 p-6 shadow-2xl shadow-teal-950/60 backdrop-blur-xl space-y-5">
                {/* Mock Window Header */}
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-teal-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-slate-600" />
                    <span className="ml-2 text-xs font-mono text-slate-400">
                      rcm-operations-scorecard.live
                    </span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-500/15 border border-teal-400/30 text-[10px] font-mono text-teal-300">
                    EST / PST SYNCED
                  </span>
                </div>

                {/* Simulated Mini Performance Bars */}
                <div className="rounded-2xl border border-slate-800 bg-[#061116]/90 p-4 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono">
                      First-Pass Claim Acceptance
                    </span>
                    <span className="text-teal-300 font-bold font-mono">
                      +14.2% vs Avg
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div className="h-full w-[98.4%] rounded-full bg-gradient-to-r from-teal-400 via-teal-300 to-amber-300" />
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-2 text-center">
                    <div className="rounded-xl bg-slate-900/90 border border-slate-800/80 p-2.5">
                      <div className="text-xs font-bold text-white">
                        &lt; 24 hrs
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Eligibility Turnaround
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-900/90 border border-slate-800/80 p-2.5">
                      <div className="text-xs font-bold text-amber-300">
                        Zero
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Single-Point Failure
                      </div>
                    </div>
                    <div className="rounded-xl bg-slate-900/90 border border-slate-800/80 p-2.5">
                      <div className="text-xs font-bold text-teal-300">
                        30-Day
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Flexible Pilot
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dual Highlight Cards (Matches Preview Image) */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-amber-400/30 bg-gradient-to-br from-amber-500/10 to-transparent p-4">
                    <div className="text-3xl font-extrabold text-amber-300">
                      98.4%
                    </div>
                    <div className="text-xs font-medium text-slate-200 mt-1">
                      Clean Claim Rate
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Pre-submission modifier & payer scrubbing
                    </div>
                  </div>
                  <div className="rounded-2xl border border-teal-400/30 bg-gradient-to-br from-teal-500/10 to-transparent p-4">
                    <div className="w-8 h-8 rounded-xl bg-teal-500/20 border border-teal-400/40 flex items-center justify-center text-teal-300 mb-2">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-bold text-white">
                      HIPAA & BAA Certified
                    </div>
                    <div className="text-[11px] text-slate-400 mt-1">
                      Encrypted Workspace, VPN & audit trails
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* =========================================================
              COMPACT 5 CO-FOUNDERS LEADERSHIP BAR (HERO FOOTER)
             ========================================================= */}
          <div className="mt-14 rounded-2xl border border-teal-500/25 bg-[#091A21]/90 p-4 sm:p-5 backdrop-blur-md">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="shrink-0">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-[10px] font-mono uppercase tracking-wider text-amber-300 mb-1">
                  5 Co-Founders Leadership
                </span>
                <h2 className="text-base font-bold text-white">
                  {COMPANY.name} Founding Team
                </h2>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 flex-1">
                {CO_FOUNDERS.map((founder) => (
                  <div
                    key={founder.name}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#071318]/90 px-3 py-2"
                  >
                    <div
                      className={`w-8 h-8 rounded-full overflow-hidden flex items-center justify-center text-xs font-bold shrink-0 ${
                        founder.accent === 'amber'
                          ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                          : 'bg-teal-400/20 text-teal-300 border border-teal-400/40'
                      }`}
                    >
                      {founder.image ? (
  <img
    src={founder.image}
    alt={founder.name}
    className="w-full h-full object-cover"
  />
) : (
  founder.initials
)}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white truncate">
                        {founder.name}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        Co-Founder
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="#founders"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full border border-amber-400/40 bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 font-semibold text-xs shrink-0 transition"
              >
                View Portfolios
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          PAYER & EHR COMPATIBILITY STRIP
         ========================================================= */}
      <section className="border-y border-slate-800/80 bg-[#050E12] py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-[11px] font-mono uppercase tracking-wider text-slate-500 mr-2">
              Production Payer & Portal Stack:
            </span>
            {PAYERS_AND_TOOLS.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-lg bg-[#091A21] border border-slate-800 text-xs font-mono text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          SERVICES SECTION
         ========================================================= */}
      <section
        id="services"
        className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-2xl mb-12">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-teal-400 mb-2">
            End-to-End Revenue Cycle Coverage
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Built for US Clinics, Solo Providers & Billing Companies
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            Unlike generalist VA agencies that learn healthcare on your dime,
            our specialists walk into your EHR and payer portals ready on Day 1.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-slate-800 bg-[#0A1A21]/80 hover:border-teal-400/40 p-6 flex flex-col justify-between transition group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-2.5 py-1 rounded-md bg-teal-500/10 border border-teal-400/25 text-[11px] font-mono text-teal-300">
                    {service.badge}
                  </span>
                  <Activity className="w-4 h-4 text-slate-500 group-hover:text-teal-400 transition" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                  {service.description}
                </p>
              </div>

              <ul className="space-y-2 border-t border-slate-800/80 pt-4">
                {service.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-xs text-slate-300"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================================
          TRANSPARENT ENGAGEMENT & PRICING TIERS
         ========================================================= */}
      <section
        id="pricing"
        className="py-20 border-y border-slate-800/80 bg-gradient-to-b from-[#061015] to-[#08171E]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-300 mb-2">
              Transparent Monthly Retainers
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Predictable Pricing. Zero Overhead Surprises.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-3">
              Every engagement includes a signed HIPAA BAA, custom clinic SOP
              documentation, and backup co-founder coverage.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-7 items-stretch">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`rounded-3xl p-7 flex flex-col justify-between relative ${
                  tier.featured
                    ? 'border-2 border-teal-400 bg-gradient-to-b from-[#0D2730] to-[#08171D] shadow-2xl shadow-teal-950/70'
                    : 'border border-slate-800 bg-[#0A1920]/90'
                }`}
              >
                {tier.featured && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-[#071318] font-extrabold text-[11px] uppercase tracking-wider shadow-md">
                    Most Popular
                  </span>
                )}

                <div>
                  <div className="text-xs font-mono text-teal-300 uppercase tracking-wider">
                    {tier.subtitle}
                  </div>
                  <h3 className="text-xl font-extrabold text-white mt-1">
                    {tier.name}
                  </h3>
                  <div className="text-xs text-slate-400 mt-1">
                    {tier.hours}
                  </div>

                  <div className="my-6 pb-6 border-b border-slate-800">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl font-extrabold text-white">
                        {tier.price}
                      </span>
                      <span className="text-sm text-slate-400">
                        {tier.period}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-amber-300 mt-2">
                      {tier.effectiveRate}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() =>
                    openAuditWithPlan(`${tier.name} (${tier.price})`)
                  }
                  className={`w-full py-3.5 rounded-full font-bold text-xs sm:text-sm transition cursor-pointer ${
                    tier.featured
                      ? 'bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-[#041014] shadow-lg shadow-teal-500/25'
                      : 'border border-slate-700 bg-slate-900/80 hover:border-teal-400/50 text-white'
                  }`}
                >
                  Select {tier.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          HIPAA & DATA SECURITY FRAMEWORK
         ========================================================= */}
      <section
        id="hipaa"
        className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="rounded-3xl border border-teal-500/25 bg-gradient-to-br from-[#0A1F27] to-[#071318] p-8 sm:p-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/15 border border-teal-400/30 text-xs font-mono text-teal-300">
                <Lock className="w-3.5 h-3.5" />
                Zero-Compromise Compliance
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Enterprise-Grade HIPAA & PHI Security Protocol
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed">
                Patient data protection is built into our daily operations—never
                treated as an afterthought. Every engagement follows strict
                access, encryption, and audit controls.
              </p>
            </div>

            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Signed Business Associate Agreement',
                  desc: 'Executed BAA before any EHR credentials or patient demographic files are shared.',
                },
                {
                  title: 'Encrypted Workspace & VPN',
                  desc: 'Dedicated encrypted email, VPN-protected workstations, and zero personal device PHI storage.',
                },
                {
                  title: 'Role-Based Access & Credential Vaults',
                  desc: 'Least-privilege EHR user permissions managed through encrypted password vaults.',
                },
                {
                  title: '24-Hour Incident & Audit Protocol',
                  desc: 'Documented breach response procedures and annual HIPAA compliance certification for all specialists.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-800 bg-[#071318]/90 p-5"
                >
                  <div className="flex items-center gap-2 text-teal-300 font-bold text-sm mb-1.5">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    <span>{item.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          FIVE CO-FOUNDERS LEADERSHIP & INDIVIDUAL PORTFOLIOS
         ========================================================= */}
      <section
        id="founders"
        className="py-20 border-t border-slate-800/80 bg-[#050E12]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <div className="text-xs font-mono uppercase tracking-[0.2em] text-amber-300 mb-2">
              Meet the Founding Partners
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Five Co-Founders. Direct Accountability.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 mt-3">
              Inspect our individual healthcare track records and live executive
              portfolios—you work directly with the specialists leading your
              revenue cycle.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CO_FOUNDERS.map((founder) => (
              <div
                key={founder.name}
                className="rounded-2xl overflow-hidden border border-slate-800 bg-[#091A21]/90 hover:border-teal-400/40 p-6 flex flex-col justify-between transition"
              >
                <div>
                  <div className="flex items-center gap-3.5 mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-base shrink-0 ${
                        founder.accent === 'amber'
                          ? 'bg-gradient-to-br from-amber-400/25 to-amber-600/10 text-amber-300 border border-amber-400/40'
                          : 'bg-gradient-to-br from-teal-400/25 to-teal-600/10 text-teal-300 border border-teal-400/40'
                      }`}
                    >
                      {founder.image ? (
  <img
    src={founder.image}
    alt={founder.name}
    className="w-full h-full object-cover"
  />
) : (
  founder.initials
)}
                    </div>
                    <div>
                      <h3 className="text-base font-extrabold text-white">
                        {founder.name}
                      </h3>
                      <div className="text-xs font-medium text-teal-300">
                        {founder.role}
                      </div>
                    </div>
                  </div>

                  <div className="inline-block px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-[11px] font-mono text-amber-300 mb-3">
                    {founder.experience}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {founder.strength}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80">
                  {founder.portfolioUrl ? (
                    <a
                      href={founder.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-teal-500/20 to-amber-500/15 hover:from-teal-500/30 hover:to-amber-500/25 border border-teal-400/40 text-white font-semibold text-xs transition"
                    >
                      <span>
                        View {founder.name.split(' ')[0]}’s Executive Portfolio
                      </span>
                      <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                    </a>
                  ) : (
                    <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <BadgeCheck className="w-4 h-4 text-teal-400" />
                        Verified Co-Founder Lead
                      </span>
                      <span className="text-[10px] font-mono uppercase text-slate-500">
                        Portfolio Soon
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          FOOTER & FINAL CTA
         ========================================================= */}
      <footer className="border-t border-slate-800 bg-[#040B0E] py-12 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <div className="font-extrabold text-white text-base">
              {COMPANY.name}{' '}
              <span className="text-teal-400">{COMPANY.suffix}</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              US Healthcare Revenue Cycle Management & Dedicated Medical VA
              Operations • {COMPANY.hoursCoverage}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${COMPANY.email}`}
              className="text-xs font-mono text-slate-300 hover:text-teal-300 transition"
            >
              {COMPANY.email}
            </a>
            <button
              onClick={() => openAuditWithPlan(selectedPlan)}
              className="px-5 py-2.5 rounded-full bg-teal-500 hover:bg-teal-400 text-[#041014] font-bold text-xs transition cursor-pointer"
            >
              Book Discovery Call
            </button>
          </div>
        </div>
      </footer>

      {/* =========================================================
          FREE RCM AUDIT & DISCOVERY MODAL
         ========================================================= */}
      {auditModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
          <div className="relative w-full max-w-lg rounded-3xl border border-teal-400/30 bg-[#091A21] p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => {
                setAuditModalOpen(false);
                setSubmitStatus('idle');
              }}
              className="absolute top-5 right-5 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-xs font-mono uppercase tracking-wider text-teal-300 mb-1">
              Free 20-Minute Practice RCM Consultation
            </div>
            <h3 className="text-2xl font-extrabold text-white">
              Partner with {COMPANY.name} {COMPANY.suffix}
            </h3>
            <p className="text-xs text-slate-300 mt-1 mb-6">
              Tell us about your practice workflow and payer mix—our founding
              team will prepare a tailored coverage plan.
            </p>

            {submitStatus === 'success' ? (
              <div className="rounded-2xl border border-teal-400/30 bg-teal-500/10 p-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-teal-300 mx-auto" />
                <h4 className="text-lg font-bold text-white">
                  Inquiry Received!
                </h4>
                <p className="text-xs text-slate-300">
                  Thank you, {formState.name}. One of our Co-Founders will
                  respond within 1 business day.
                </p>
                <a
                  href={COMPANY.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 text-[#071318] font-bold text-xs"
                >
                  Open Instant Discovery Room
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="Dr. Sarah Jenkins"
                      className="w-full rounded-xl bg-[#061015] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Practice / Billing Company *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.clinic}
                      onChange={(e) =>
                        setFormState({ ...formState, clinic: e.target.value })
                      }
                      placeholder="Summit Behavioral Health"
                      className="w-full rounded-xl bg-[#061015] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="sarah@summitclinic.com"
                      className="w-full rounded-xl bg-[#061015] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono text-slate-400 mb-1">
                      Engagement Model
                    </label>
                    <select
                      value={formState.plan}
                      onChange={(e) =>
                        setFormState({ ...formState, plan: e.target.value })
                      }
                      className="w-full rounded-xl bg-[#061015] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
                    >
                      <option>Fractional RCM Pod ($950/mo)</option>
                      <option>
                        Full-Time Dedicated Specialist ($1,650/mo)
                      </option>
                      <option>Enterprise Clinic Pod (Custom)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono text-slate-400 mb-1">
                    EHR System & Current Bottlenecks
                  </label>
                  <textarea
                    rows={3}
                    value={formState.notes}
                    onChange={(e) =>
                      setFormState({ ...formState, notes: e.target.value })
                    }
                    placeholder="e.g., Using eClinicalWorks, need help clearing 60-day BCBS/UHC denials and daily prior authorizations..."
                    className="w-full rounded-xl bg-[#061015] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-teal-400"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-teal-400 to-teal-500 hover:from-teal-300 hover:to-teal-400 text-[#041014] font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-teal-500/25 transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  {submitStatus === 'submitting'
                    ? 'Sending Request...'
                    : 'Request Free RCM Audit'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
