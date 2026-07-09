# UOWD Student Visa Application Portal

A Next.js form for students to apply for visas. All data is saved locally (in browser localStorage) until we wire it up to SharePoint.

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Running Locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **Landing page** (`/`) — Info and CTA to start
2. **Apply wizard** (`/apply/[id]/...`) — Multi-step form
   - Step 2: Personal Information
   - Step 3: Parents Information
   - Step 4: Address (stub)
   - Step 5: Emergency Contact (stub)
   - Step 6: Passport (stub)
   - Step 7: Documents (stub)
   - Step 8: Review & Submit (stub)

### Data Flow

- Form data is saved to **browser localStorage** under the key `visa-app-{applicationId}`
- Each step validates against a Zod schema before saving
- The `useWizardState` hook handles loading/saving

### Business Logic

- **Age calculation**: Computed from date of birth, shows warning if under 18
- **Passport validity**: Checks if expires within 6 months, shows warning
- **Conditional documents**: Built in but not yet displayed in UI (see `getConditionalDocs()`)

## To Add More Steps

Each step follows the same pattern:

1. Create a new folder under `/app/apply/[id]/` (e.g., `/address`)
2. Create a `page.tsx` file
3. Copy the structure from `/personal/page.tsx`
4. Update the Zod schema import and form fields

Example:

```typescript
// app/apply/[id]/address/page.tsx
import { addressSchema, Address } from "@/lib/validation/schemas";

export default function AddressStep() {
  // Same pattern as personal step
}
```

## To Connect to SharePoint

Once you have admin access to your M365 tenant:

1. Follow Phase 1 setup in the main design doc
2. Create API routes in `/app/api/applications/...`
3. Replace the localStorage calls with fetch() to your API
4. No frontend changes needed — `useWizardState` will work the same

## Project Structure

```
uowd-visa-portal/
├── app/
│   ├── page.tsx                 # Landing
│   ├── apply/
│   │   ├── page.tsx            # Create draft, redirect
│   │   └── [id]/
│   │       ├── layout.tsx       # Wizard shell
│   │       ├── personal/
│   │       ├── parents/
│   │       └── ...
│   └── api/                     # API routes (empty for now)
├── components/
│   └── wizard/
│       ├── ProgressBar.tsx
│       └── FormField.tsx
├── lib/
│   ├── validation/
│   │   ├── schemas.ts          # Zod schemas for each step
│   │   └── business-rules.ts   # Age, minor, passport logic
│   └── hooks/
│       └── useWizardState.ts   # localStorage management
└── README.md
```

## Next Steps

1. **Test locally** — fill out the form, check localStorage in DevTools
2. **Add remaining steps** — copy the pattern from `/personal` and `/parents`
3. **Get admin access** — work with UOWD IT to set up Azure AD app
4. **Wire to SharePoint** — create API routes and swap localStorage for real calls
5. **Styling** — customize colors and fonts in Tailwind config
