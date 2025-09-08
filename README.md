# EcoStyle Match - Sustainable Fashion Discovery

A Next.js Base Mini App that helps users discover eco-friendly fashion that perfectly matches their personal style preferences through AI-powered recommendations.

## 🌱 Features

- **Style Profile Creation**: Comprehensive style preference setup with brands, fits, aesthetics, colors, and price ranges
- **AI-Powered Recommendations**: OpenAI-generated personalized eco-friendly clothing suggestions
- **Micro-transactions**: Pay-per-recommendation model ($0.50 per recommendation, $5 for 12)
- **Sustainability Scoring**: Environmental impact information for each recommendation
- **User Authentication**: Secure login via Privy (wallet, email, SMS)
- **Responsive Design**: Optimized for both desktop and mobile experiences

## 🚀 Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, Tailwind CSS
- **Authentication**: Privy
- **Database**: Supabase
- **AI**: OpenAI GPT-4
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js 18+ installed
- A Supabase account and project
- An OpenAI API key
- A Privy account and app ID

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecostyle-match
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your environment variables:
   ```env
   # Supabase Configuration
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   
   # OpenAI Configuration
   OPENAI_API_KEY=your_openai_api_key
   
   # Privy Configuration
   NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
   
   # Application Configuration
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Set up Supabase database**
   
   Create the following tables in your Supabase database:

   ```sql
   -- Users table
   CREATE TABLE users (
     user_id TEXT PRIMARY KEY,
     style_preferences JSONB NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Recommendations table
   CREATE TABLE recommendations (
     recommendation_id TEXT PRIMARY KEY,
     user_id TEXT REFERENCES users(user_id),
     brand_name TEXT NOT NULL,
     item_name TEXT NOT NULL,
     item_url TEXT NOT NULL,
     eco_impact_summary TEXT NOT NULL,
     price DECIMAL(10,2),
     image_url TEXT,
     category TEXT,
     sustainability_score INTEGER DEFAULT 80,
     timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Payment transactions table
   CREATE TABLE payment_transactions (
     transaction_id TEXT PRIMARY KEY,
     user_id TEXT REFERENCES users(user_id),
     amount DECIMAL(10,2) NOT NULL,
     currency TEXT DEFAULT 'USD',
     status TEXT CHECK (status IN ('pending', 'completed', 'failed')) DEFAULT 'pending',
     recommendation_count INTEGER NOT NULL,
     timestamp TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Create indexes for better performance
   CREATE INDEX idx_recommendations_user_id ON recommendations(user_id);
   CREATE INDEX idx_recommendations_timestamp ON recommendations(timestamp DESC);
   CREATE INDEX idx_transactions_user_id ON payment_transactions(user_id);
   CREATE INDEX idx_transactions_status ON payment_transactions(status);
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── recommendations/
│   │   ├── users/
│   │   └── payments/
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   └── cards/            # Card components
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
│   ├── supabase.ts       # Supabase client and services
│   ├── openai.ts         # OpenAI integration
│   └── utils.ts          # Utility functions
├── types/                # TypeScript type definitions
└── styles/               # Additional styles
```

## 🎨 Design System

The application uses a custom design system with:

- **Colors**: Primary green (#4ade80), accent teal (#06b6d4)
- **Typography**: Display, heading, body, and caption styles
- **Spacing**: Consistent 8px grid system
- **Shadows**: Custom shadow utilities
- **Animations**: Smooth transitions and micro-interactions

## 🔧 API Endpoints

### Users
- `POST /api/users` - Create or update user profile
- `GET /api/users?userId={id}` - Get user profile
- `PUT /api/users` - Update user profile

### Recommendations
- `POST /api/recommendations` - Generate new recommendations
- `GET /api/recommendations?userId={id}` - Get user's recommendations

### Payments
- `POST /api/payments` - Process payment for credits
- `GET /api/payments?userId={id}` - Get user's transactions
- `PUT /api/payments` - Update transaction status

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository to Vercel**
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will automatically build and deploy

### Manual Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Start the production server**
   ```bash
   npm start
   ```

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Yes |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Privy application ID | Yes |
| `NEXT_PUBLIC_APP_URL` | Application URL | Yes |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Include error messages and steps to reproduce

## 🔮 Future Enhancements

- [ ] Social sharing of recommendations
- [ ] Wishlist functionality
- [ ] Advanced filtering options
- [ ] Integration with more sustainable fashion brands
- [ ] Mobile app version
- [ ] Recommendation history and analytics
- [ ] Community features and reviews

## 📊 Performance

The application is optimized for:
- Fast initial page load
- Efficient API calls
- Responsive design
- Smooth animations
- SEO optimization

## 🌍 Sustainability Focus

EcoStyle Match is committed to promoting sustainable fashion by:
- Featuring only eco-friendly and ethical brands
- Providing transparency about environmental impact
- Encouraging conscious consumption
- Supporting sustainable fashion discovery
