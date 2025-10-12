
# NMTSA Education Platform - Team Sharky

## Quick Links 🔗
- [DevPost Project](https://devpost.com/software/sharky-y52zxk)
- [Demo Video](https://youtu.be/4TOdgJoNeq8)
- [Team Slack Channel](https://opportunity-hack.slack.com/app_redirect?channel=sharky)
- [Nonprofit Partner: NMTSA](https://ohack.dev/nonprofit/D41SIwT6pc48JNy5zUX7)


## Team Sharky 🦈
Krystal Truong (https://github.com/ktruong0712)
Tan Nguyen (https://github.com/TQuanNg)
Mitansh Maheshwari (account got banned, username - mitanshm680)
Mitansh Maheshwari (another account got banned, username - mitansh680)

## Problem Statement 🎯

**Breaking the Barriers to Neurologic Music Therapy Education**

The National Music Therapy of Southern Arizona (NMTSA) faces a critical challenge that's holding back their mission to help individuals with neurological conditions: *their life-changing educational content is trapped in a maze of Google Drive folders, manual email sharing, and an outdated website.*

### The Pain Points:
- **📧 Manual Chaos**: Therapists spend hours manually granting access to individual videos via email—a process repeated hundreds of times for parents, teachers, and healthcare professionals
- **🌍 Lost Global Opportunities**: Despite international demand for their groundbreaking neurologic music therapy training, NMTSA's post-COVID expansion is hindered by an inability to efficiently deliver content worldwide
- **💰 Missed Revenue**: Without payment processing or user accounts, they can't monetize professional development courses or offer tiered content access
- **♿ Accessibility Gaps**: Families navigating conditions like autism and dementia need multi-language support, captions, and accessibility features that don't exist in their current system
- **📊 Zero Visibility**: Administrators have no way to track who's accessing what content, measure engagement, or understand the impact of their educational materials
- **👥 Role Confusion**: No distinction between public visitors, paying professionals seeking CEUs, active clients, and family caregivers—everyone gets the same limited experience

### The Stakes:
Every day this problem persists, NMTSA staff burn time on administrative tasks instead of serving clients, potential revenue from online training slips away, and families struggle to find the evidence-based resources that could transform their therapy journey.

## Our Solution 💡

**A Modern Learning Management System Purpose-Built for Neurologic Music Therapy**

We're building an intelligent, role-based education platform that transforms how NMTSA delivers training and resources to three distinct audiences:

### 🎓 For Healthcare Professionals:
- Structured continuing education courses with automatic certificate generation
- Progress tracking across multi-session training programs
- Video streaming with downloadable resources (PDFs, worksheets, audio files)
- Payment processing for premium professional development content
- Mobile-responsive design for on-the-go learning

### 👨‍👩‍👧‍👦 For Families & Clients:
- Secure access to personalized content assigned by their neurologic music therapist
- Multi-language support for diverse communities
- Accessibility-first design (captions, text-to-speech, high-contrast modes)
- Ability to share specific resources with teachers, doctors, and care teams
- Free public videos to learn about NMTSA's approach

### 🛠️ For NMTSA Administrators:
- Intuitive content management (upload, organize, and assign videos/articles)
- Granular access control (public vs. private, individual vs. group permissions)
- User management dashboard (create accounts, manage roles, track engagement)
- Analytics to measure course effectiveness and content reach
- Time-limited access options for paid content

### Key Features Delivered:
✅ **Role-Based Access Control** - Distinct experiences for public visitors, clients, and professionals  
✅ **Smart Content Organization** - Group videos into courses, assign to specific users or roles  
✅ **Secure Authentication** - Firebase-powered user accounts with email/Google login  
✅ **Scalable Video Hosting** - Integrated storage solution replacing scattered Google Drive links  
✅ **Responsive Design** - Seamless experience across desktop, tablet, and mobile devices  
✅ **Future-Ready Architecture** - Built to scale with payment processing, certificates, and advanced features

## Tech Stack 🛠️
- **Frontend**: 
  - React 18.3.1 with TypeScript
  - Vite for build tooling
  - TailwindCSS for styling
  - Radix UI components
  - React Hook Form for form handling

- **Backend**: 
  - Firebase (Backend as a Service)
  - Firebase Authentication
  - Cloud Functions

- **Database**: 
  - Cloud Firestore
  - Firebase Storage

- **APIs**: 
  - Firebase Authentication API
  - Firestore Database API
  - Firebase Storage API

## Getting Started 🚀

### Prerequisites
- Node.js (LTS version recommended)
- npm or yarn
- Git
- A Firebase account

### Installation Steps

1. Clone the repository
```bash
git clone https://github.com/2025-Arizona-Opportunity-Hack/sharky-NMTSAEducationPlatfo.git
cd sharky-NMTSAEducationPlatfo
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
```bash
cp example.env .env
```
Edit the `.env` file with your Firebase configuration:
```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

4. Start the development server
```bash
npm run dev
```
The application will be available at `http://localhost:5173`

5. Build for production
```bash
npm run build
```

## Features 🌟
- **Multi-language Support**: Toggle between English and Spanish content
- **Course Management**: Create, edit, and organize educational content
- **User Authentication**: Secure login with email or Google account
- **Certificate Generation**: Automatic certificate creation upon course completion
- **Progress Tracking**: Monitor learning progress for users
- **Administrative Dashboard**: Manage users, courses, and certifications
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Project Structure 📁
```
src/
├── components/     # React components
├── lib/           # Utility functions and helpers
├── styles/        # Global styles and theme
└── firebase/      # Firebase configuration and services
```

## Contributing 🤝
1. Fork the repository
2. Create a new branch
3. Make your changes
4. Submit a pull request

## License 📄
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments 👏
- NMTSA for the opportunity to contribute to their mission
- Opportunity Hack for organizing this hackathon
- All the mentors and judges for their guidance

## Screenshots 📸
<img width="1913" height="873" alt="image" src="https://github.com/user-attachments/assets/8414a2a9-b68b-4375-97e1-2915efa545b1" />
<img width="1915" height="869" alt="image" src="https://github.com/user-attachments/assets/a228bb5a-a786-40f4-88c7-7dd7be7fbd94" />

## Contact 📧
For questions or feedback, please reach out to Tan Nguyen at ntminhquan2106@gmail.com

Examples of winning DevPost submissions:
- [1st place 2024](https://devpost.com/software/nature-s-edge-wildlife-and-reptile-rescue)
- [2nd place 2024](https://devpost.com/software/team13-kidcoda-steam)
- [1st place 2023](https://devpost.com/software/preservation-partners-search-engine)
- [1st place 2019](https://devpost.com/software/zuri-s-dashboard)
- [1st place 2018](https://devpost.com/software/matthews-crossing-data-manager-oj4ica)
