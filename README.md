# EcoStyle Match - Complete Base Mini App

> **Production-Ready Implementation** ✅  
> Discover eco-friendly fashion that perfectly matches your style through AI-powered recommendations and micro-transactions.

## 🌟 Features

### Core Functionality
- **🎨 Style Profile Creation**: Comprehensive form with brands, fits, aesthetics, colors, and price preferences
- **🤖 AI-Powered Recommendations**: OpenAI integration for personalized eco-friendly clothing suggestions
- **🌱 Sustainability Scoring**: Environmental impact display for each recommendation
- **💳 Micro-transactions**: $0.50 per recommendation, $5 for 12 recommendations bundle
- **🔐 User Authentication**: Privy integration with wallet, email, and SMS login options

### Technical Excellence
- **⚡ Next.js 15**: App Router with TypeScript and full type safety
- **🎨 Design System**: Complete Tailwind CSS implementation with custom tokens
- **📱 Responsive Design**: Mobile-first approach with desktop optimization
- **🔄 State Management**: Custom hooks for recommendations, credits, and payments
- **🛡️ Error Handling**: Comprehensive error boundaries and user feedback

## 🏗️ Architecture

### Project Structure
```
src/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── users/         # User management
│   │   ├── recommendations/ # AI recommendations
│   │   └── payments/      # Micro-transactions
│   ├── dashboard/         # Main dashboard page
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx          # Landing page
│   └── globals.css       # Global styles
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── forms/            # Form components
│   └── cards/            # Card components
├── hooks/                # Custom React hooks
├── lib/                  # Utility libraries
└── types/                # TypeScript definitions
```

### Core Components

#### UI Components
- **Button**: Flexible button with multiple variants (default, outline, ghost)
- **Card**: Card system with header, content, and footer
- **Input**: Form input with proper styling and validation
- **Badge**: Status and tag indicators
- **EcoTag**: Custom sustainability score display

#### Feature Components
- **ProfileForm**: Multi-step style preference form with:
  - Brand selection and custom input
  - Fit preferences (slim, regular, oversized, etc.)
  - Aesthetic choices (minimalist, bohemian, streetwear, etc.)
  - Color palette selection
  - Price range configuration
  - Category filtering
- **RecommendationCard**: AI-generated recommendation display with:
  - Product image and details
  - Sustainability score
  - Price information
  - Action buttons
  - Multiple variants (compact/full)

### API Architecture

#### RESTful Endpoints
- `POST /api/users` - Create/update user profiles
- `GET /api/users/[id]` - Fetch user profile
- `POST /api/recommendations` - Generate AI recommendations
- `POST /api/payments` - Process micro-transactions
- `GET/POST/PUT /api/users/[id]/credits` - Credit management

#### Data Models
```typescript
interface UserProfile {
  userId: string;
  stylePreferences: {
    brands: string[];
    fits: string[];
    aesthetics: string[];
    colors: string[];
    priceRange: [number, number];
    categories?: string[];
  };
}

interface Recommendation {
  id: string;
  brandName: string;
  itemName: string;
  itemUrl: string;
  price: number;
  sustainabilityScore: number;
  ecoImpactSummary: string;
  imageUrl?: string;
}
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account for database
- OpenAI or OpenRouter API key
- Privy account for authentication
- OnchainKit API key for Base integration

### 1. Installation
```bash
# Clone the repository
git clone <repository-url>
cd ecostyle-match

# Install dependencies
npm install
```

### 2. Environment Setup
```bash
# Copy environment template
cp .env.example .env.local
```

Fill in your API keys in `.env.local`:

```env
# Required: OnchainKit for Base Mini App
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key

# Required: AI recommendations
OPENAI_API_KEY=your_openai_api_key
# OR
OPENROUTER_API_KEY=your_openrouter_api_key

# Required: Database
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Required: Authentication
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
PRIVY_APP_SECRET=your_privy_app_secret
```

### 3. Database Setup

Create the following tables in your Supabase database:

```sql
-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT UNIQUE NOT NULL,
  style_preferences JSONB,
  credits INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Recommendations table
CREATE TABLE recommendations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  brand_name TEXT NOT NULL,
  item_name TEXT NOT NULL,
  item_url TEXT,
  price DECIMAL(10,2),
  sustainability_score INTEGER,
  eco_impact_summary TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Payment transactions table
CREATE TABLE payment_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  credits INTEGER NOT NULL,
  transaction_id TEXT,
  status TEXT DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE recommendations ENABLE ROW LEVEL SECURITY;
ALTER TABLE payment_transactions ENABLE ROW LEVEL SECURITY;

-- Create policies (adjust based on your auth setup)
CREATE POLICY "Users can view own data" ON users FOR SELECT USING (auth.uid()::text = user_id);
CREATE POLICY "Users can update own data" ON users FOR UPDATE USING (auth.uid()::text = user_id);
```

### 4. Development

```bash
# Start development server
npm run dev

# Type checking
npm run type-check

# Linting
npm run lint
```

Visit [http://localhost:3000](http://localhost:3000) to see the app.

## 🎨 Design System

### Color Palette
```css
:root {
  --primary: hsl(130, 70%, 45%);      /* Green primary */
  --accent: hsl(170, 80%, 50%);       /* Teal accent */
  --background: hsl(0, 0%, 98%);      /* Light background */
  --surface: hsl(0, 0%, 100%);       /* White surface */
  --text-primary: hsl(0, 0%, 15%);   /* Dark text */
  --text-secondary: hsl(0, 0%, 45%); /* Gray text */
}
```

### Typography Scale
- **Display**: `text-3xl font-bold` - Main headings
- **Heading**: `text-xl font-semibold` - Section headings  
- **Body**: `text-base font-normal leading-relaxed` - Body text
- **Caption**: `text-sm font-medium text-secondary` - Small text

### Component Variants
- **Button**: `default`, `outline`, `ghost`, `destructive`
- **Card**: Standard card with optional header/footer
- **EcoTag**: `positive`, `neutral` sustainability indicators
- **RecommendationCard**: `withImage`, `compact` display modes

## 🔄 User Flows

### 1. Onboarding Flow
```
Landing Page → Authentication (Privy) → Profile Creation → Dashboard
```

### 2. Recommendation Flow
```
Dashboard → Generate Recommendations → AI Processing → Results Display
```

### 3. Payment Flow
```
No Credits → Payment Modal → Purchase Options → Credit Addition → Continue
```

## 🚀 Deployment

### Vercel Deployment (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

### Environment Variables for Production
Ensure all environment variables from `.env.example` are set in your deployment platform.

### Database Migration
Run the SQL schema in your production Supabase instance.

## 🧪 Testing & Quality

### Type Safety
- Full TypeScript implementation
- Strict type checking enabled
- Custom type definitions for all data models

### Error Handling
- Comprehensive error boundaries
- User-friendly error messages
- Graceful fallbacks for API failures

### Performance
- Optimized components with proper memoization
- Efficient API calls with proper caching
- Responsive images and lazy loading

## 📋 API Documentation

### User Management
```typescript
POST /api/users
Body: { userId: string, stylePreferences: StylePreferences }
Response: UserProfile

GET /api/users/[id]
Response: UserProfile | null
```

### Recommendations
```typescript
POST /api/recommendations
Body: { userProfile: UserProfile }
Response: Recommendation[]
```

### Payments
```typescript
POST /api/payments
Body: { amount: number, credits: number, description: string }
Response: { success: boolean, transactionId?: string }
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes
4. Add tests if applicable
5. Commit your changes: `git commit -m 'Add amazing feature'`
6. Push to the branch: `git push origin feature/amazing-feature`
7. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team.

---

**Built with ❤️ for sustainable fashion discovery**
