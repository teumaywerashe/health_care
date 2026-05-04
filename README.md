# HealthCare Platform

A production-grade full-stack healthcare management platform built with Next.js 14 (App Router), TypeScript, Appwrite, and Tailwind CSS.

## Tech Stack

- **Frontend**: Next.js 16 (App Router), TypeScript
- **Styling**: Tailwind CSS v4 + custom dark theme
- **Backend**: Appwrite (Auth, Database, Storage)
- **Forms**: React Hook Form + Zod v4
- **Notifications**: Twilio SMS
- **Error Monitoring**: Sentry
- **Deployment**: Vercel

## Features

- Patient registration with multi-step form
- Appointment scheduling with double-booking prevention
- Admin dashboard with analytics and appointment management
- Medical records upload/download (PDF + images)
- SMS notifications via Twilio
- Role-based access (admin passkey)
- Audit logging
- Pagination, search, and filtering

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── admin/              # Admin dashboard
│   ├── patients/[userId]/  # Patient flows
│   └── globals.css
├── components/
│   ├── admin/              # Admin-specific components
│   ├── forms/              # Form components
│   └── ui/                 # Reusable UI primitives
├── hooks/                  # Custom React hooks
├── lib/                    # Config, utils, validation, constants
├── services/               # API/Appwrite service layer
└── types/                  # TypeScript types
scripts/
└── setup-appwrite.ts       # Database setup script
```

## Setup

### 1. Clone and install

```bash
git clone <repo>
cd healthcare-platform
npm install
```

### 2. Configure environment variables

Copy `.env.local` and fill in your values:

```bash
cp .env.local .env.local
```

Required variables:

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_APPWRITE_ENDPOINT` | Appwrite endpoint (e.g. `https://cloud.appwrite.io/v1`) |
| `NEXT_PUBLIC_APPWRITE_PROJECT_ID` | Your Appwrite project ID |
| `APPWRITE_API_KEY` | Server-side API key with full permissions |
| `NEXT_PUBLIC_DATABASE_ID` | Appwrite database ID |
| `NEXT_PUBLIC_PATIENT_COLLECTION_ID` | `patients` |
| `NEXT_PUBLIC_APPOINTMENT_COLLECTION_ID` | `appointments` |
| `NEXT_PUBLIC_MEDICAL_RECORD_COLLECTION_ID` | `medical_records` |
| `NEXT_PUBLIC_AUDIT_LOG_COLLECTION_ID` | `audit_logs` |
| `NEXT_PUBLIC_STORAGE_BUCKET_ID` | `medical_files` |
| `NEXT_PUBLIC_ADMIN_PASSKEY` | Admin access passkey |
| `TWILIO_ACCOUNT_SID` | Twilio account SID |
| `TWILIO_AUTH_TOKEN` | Twilio auth token |
| `TWILIO_PHONE_NUMBER` | Twilio phone number |
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN |

### 3. Set up Appwrite

Create a project at [cloud.appwrite.io](https://cloud.appwrite.io), then run:

```bash
npm run setup:appwrite
```

This creates all collections, attributes, and the storage bucket automatically.

### 4. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Admin Access

Navigate to `/?admin=true` or click the "Admin" link on the home page. Enter your `NEXT_PUBLIC_ADMIN_PASSKEY` to access the dashboard at `/admin`.

## Deployment (Vercel)

1. Push to GitHub
2. Import project in Vercel
3. Add all environment variables from `.env.local`
4. Deploy

## Database Schema

### Patients
`userId`, `name`, `email`, `phone`, `birthDate`, `gender`, `address`, `occupation`, `emergencyContactName`, `emergencyContactNumber`, `primaryPhysician`, `insuranceProvider`, `insurancePolicyNumber`, `allergies`, `currentMedication`, `familyMedicalHistory`, `pastMedicalHistory`, `identificationType`, `identificationNumber`, `privacyConsent`

### Appointments
`userId`, `patient` (ref), `primaryPhysician`, `schedule`, `status`, `reason`, `note`, `cancellationReason`

### Medical Records
`patientId`, `fileId`, `fileName`, `fileType`, `fileSize`, `description`, `uploadedAt`

### Audit Logs
`adminId`, `action`, `targetId`, `targetType`, `details`
