# Investment Platform

A professional investment platform built with Next.js, MongoDB Atlas, and modern web technologies. Features daily returns, referral system, and mobile-responsive design.

## Features

- **User Authentication** - Secure registration and login system
- **Investment Plans** - Multiple plans with different returns and durations
- **Daily Returns** - Automated daily profit calculations
- **Referral System** - Multi-level referral commissions
- **Mobile Responsive** - Optimized for all devices
- **Professional UI** - Ultra-minimalist design with smooth animations
- **Real-time Dashboard** - Track investments, earnings, and referrals

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Node.js
- **Database**: MongoDB Atlas
- **Authentication**: JWT tokens, bcryptjs
- **UI Components**: Heroicons, Framer Motion
- **Styling**: Tailwind CSS with custom design system

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas account
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd investment-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.mongodb.net/investment-platform?retryWrites=true&w=majority
NEXTAUTH_SECRET=your-nextauth-secret-key-here
NEXTAUTH_URL=http://localhost:3000
JWT_SECRET=your-jwt-secret-key-here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Setup

### MongoDB Atlas Configuration

1. Create a MongoDB Atlas account at [mongodb.com](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Create a database user with read/write permissions
4. Get your connection string and update the `MONGODB_URI` in `.env.local`
5. Whitelist your IP address in Network Access

### Initial Data

The application will automatically create the necessary collections when you first run it. You can seed initial investment plans through the admin interface or API.

## Project Structure

```
├── app/                    # Next.js 13+ app directory
│   ├── api/               # API routes
│   ├── auth/              # Authentication pages
│   ├── dashboard/         # User dashboard
│   ├── plans/             # Investment plans
│   └── globals.css        # Global styles
├── components/            # Reusable components
├── lib/                   # Utility functions
│   ├── mongodb.ts         # Database connection
│   └── auth.ts            # Authentication utilities
├── models/                # MongoDB models
│   ├── User.ts
│   ├── Plan.ts
│   ├── Investment.ts
│   └── Transaction.ts
└── types/                 # TypeScript type definitions
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Plans
- `GET /api/plans` - Get all active investment plans
- `POST /api/plans` - Create new investment plan (admin)

### Investments
- `GET /api/investments` - Get user investments
- `POST /api/investments` - Create new investment

### Transactions
- `GET /api/transactions` - Get user transactions
- `POST /api/transactions` - Create new transaction

## Features to Implement

### Phase 1 (Current)
- [x] User authentication system
- [x] Investment plans display
- [x] Basic dashboard layout
- [x] Responsive design
- [x] Database models

### Phase 2 (Next)
- [ ] Investment creation and management
- [ ] Daily profit calculation system
- [ ] Withdrawal system
- [ ] Referral tracking and commissions
- [ ] Admin dashboard

### Phase 3 (Future)
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] Mobile app
- [ ] Multi-language support

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed on any platform that supports Node.js:
- Netlify
- Railway
- Heroku
- DigitalOcean App Platform

## Security Considerations

- All passwords are hashed using bcryptjs
- JWT tokens for secure authentication
- Input validation and sanitization
- Rate limiting (to be implemented)
- HTTPS in production
- Environment variables for sensitive data

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the GitHub repository.