# Mpumalanga Tourism & Parks Agency

A modern, responsive web application for the Mpumalanga Tourism & Parks Agency, built with React, TypeScript, and Vite.

## 🌟 Features

- **Modern React Application** - Built with React 19 and TypeScript
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Fast Development** - Powered by Vite for lightning-fast builds
- **Tourism Booking System** - Interactive booking forms and payment modals
- **Content Management** - Dynamic content pages and navigation
- **AWS Ready** - Configured for deployment on AWS Amplify/S3

## 🚀 Quick Start

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mpumalanga-tourism-parks-agency
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── BookingForm.tsx  # Booking form component
│   ├── ContentPages.tsx # Content management
│   ├── Footer.tsx       # Footer component
│   ├── Hero.tsx         # Hero section
│   ├── Navigation.tsx   # Navigation component
│   ├── PaymentModal.tsx # Payment modal
│   └── ReserveCard.tsx  # Reservation card
├── App.tsx             # Main app component
├── index.tsx           # App entry point
├── constants.ts        # App constants
└── types.ts           # TypeScript type definitions
```

## 🌐 Deployment

### AWS Amplify (Recommended)
1. Build the project: `npm run build`
2. Upload the `dist` folder to AWS Amplify
3. Configure build settings with the included `amplify.yml`

### AWS S3 + CloudFront
Use the included deployment script:
```bash
./deploy.sh
```

### Manual Deployment
1. Run `npm run build`
2. Upload contents of `dist/` folder to your hosting provider

## 🎨 Tech Stack

- **Frontend**: React 19, TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Fonts**: Inter, Merriweather

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)
- Large screens (1440px+)

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file for local development:
```env
# Add your environment variables here
```

### Build Configuration
The project uses Vite with the following key configurations:
- TypeScript support
- React Fast Refresh
- Tailwind CSS integration
- Asset optimization

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in this repository
- Contact the development team

## 🏛️ About Mpumalanga Tourism & Parks Agency

The Mpumalanga Tourism & Parks Agency is dedicated to promoting tourism and conservation in the beautiful Mpumalanga province of South Africa, known for its stunning landscapes, wildlife, and cultural heritage.