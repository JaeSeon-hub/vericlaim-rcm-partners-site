# RemitCraft Partners — Agency Website

Marketing and lead-intake site for **RemitCraft Partners**, a US healthcare Revenue Cycle Management (RCM) agency offering flat-rate specialist pods across eligibility verification, prior authorizations, clean claim scrubbing, denial appeals, aging AR follow-up, and 835 ERA payment posting.

## Tech Stack

- **Framework:** React + Vite
- **Linting:** Oxlint (`_oxlintrc.json`)
- **Styling:** Tailwind CSS (CDN config in `index.html`) + Google Fonts (`Inter`, `JetBrains Mono`, `Playfair Display`)
- **Icons:** `lucide-react`
- **Inquiry Form:** Web3Forms (`https://api.web3forms.com/submit` — Zero-PHI notice displayed above submit)
- **Scheduling:** Cal.com discovery booking link

## Site Sections

- **Hero & Founding Team Bar:** Positioning overview, key experience metrics, and quick access to co-founder modals
- **Pod Performance & SLA Snapshot:** First-pass acceptance, VOB turnaround, and clean-claim benchmarks
- **Services (`#services`):** Six core end-to-end US outpatient RCM workflows
- **Pricing (`#pricing`):** Interactive flat-rate monthly retainer pod selector
- **HIPAA Security (`#security`):** BAA, zero local PHI storage, VPN/MFA, and annual training safeguards
- **Co-Founders (`#founders`):** Five partner cards with expandable bio modals and keyboard navigation
- **Audit Request (`#audit`):** Non-PHI consultation form synced with the selected pod tier

## Key Files

```text
index.html                  # Page title, Open Graph tags, RC favicon, Tailwind CDN & fonts
src/App.jsx                 # Main app, company config, co-founder data, pricing, modal & form
public/team/                # Co-founder portraits (jayson, pamela, jhan, mark, ray, pamela-hero-peek)
vite.config.js              # Vite configuration
_oxlintrc.json              # Oxlint configuration
