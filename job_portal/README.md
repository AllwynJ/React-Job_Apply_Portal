# Job Portal Application

A modern, responsive job portal built with Next.js 15, featuring job listings, detailed job views, and a comprehensive application system with resume upload functionality.

## Features

### 🎯 Core Features
- **Job Listings**: Browse available positions with search and filtering
- **Job Details**: Comprehensive job descriptions with company information
- **Application System**: Complete application form with resume upload
- **File Upload**: PDF and Word document support with validation
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🔍 Search & Filtering
- Search by job title, company name, or skills
- Filter by location, job type, and experience level
- Real-time filtering results

### 📄 Resume Upload
- Drag-and-drop file upload interface
- PDF and Word document support (.pdf, .doc, .docx)
- File size validation (5MB limit)
- File type validation
- Upload progress indication

### 📱 Responsive Design
- Mobile-first approach
- Optimized for all screen sizes
- Touch-friendly interface
- Accessible design patterns

## Technology Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: CSS Modules
- **File Upload**: Native File API with validation
- **Build Tool**: Turbopack
- **Code Quality**: Biome (linting and formatting)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd job_portal
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run Biome linting
- `npm run format` - Format code with Biome

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page (job listings)
│   ├── jobs/             # Job-related pages
│   │   └── [id]/         # Dynamic job detail pages
│   └── api/              # API routes
│       └── applications/ # Application submission
├── components/            # Reusable components
│   ├── ApplicationForm.tsx
│   └── FileUpload.tsx
├── data/                 # Mock data
│   └── mockJobs.ts
└── types/                # TypeScript types
    └── job.ts
```

## Features in Detail

### Job Listings Page
- Grid layout of job cards
- Search functionality across titles, companies, and skills
- Filter options for location, type, and experience level
- Responsive design with mobile optimization
- Salary information and remote work indicators

### Job Detail Page
- Comprehensive job information display
- Company details and job requirements
- Skills matching and benefits listing
- Application modal integration
- Responsive sidebar layout

### Application Form
- Multi-section form with validation
- Personal information collection
- Professional information gathering
- Cover letter text area
- Resume upload with validation
- Form submission with error handling

### File Upload Component
- Drag-and-drop interface
- File type validation (PDF, DOC, DOCX)
- File size validation (5MB limit)
- Upload progress indication
- Error handling and user feedback
- Mobile-friendly design

## Support

If you encounter any issues or have questions, please file an issue on the GitHub repository.
