# EcoStyle Match - Base Mini App

Discover eco-friendly fashion that perfectly matches your style.

## Features

- **Style Profile Creation**: Input your preferred brands, fits, aesthetics, and color palettes
- **AI-Powered Recommendations**: Get personalized eco-friendly clothing suggestions using OpenAI
- **Eco-Impact Transparency**: See the environmental impact of each recommendation
- **Micro-transaction Model**: Pay $0.50 per recommendation or $5 for 12 recommendations
- **Base Network Integration**: Built as a Base Mini App with OnchainKit

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base network via OnchainKit
- **AI**: OpenAI/OpenRouter for recommendations
- **Styling**: Tailwind CSS with custom design system
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Fill in your API keys:
   - `NEXT_PUBLIC_ONCHAINKIT_API_KEY`: Your OnchainKit API key
   - `OPENROUTER_API_KEY`: Your OpenRouter API key for AI recommendations

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Architecture

### Core Components

- **ProfileForm**: Multi-step form for creating style preferences
- **RecommendationCard**: Displays AI-generated eco-friendly recommendations
- **PaymentModal**: Handles micro-transactions for additional recommendations
- **EcoTag**: Shows environmental impact information

### Data Flow

1. User creates style profile (brands, fits, aesthetics, colors)
2. AI generates personalized eco-friendly recommendations
3. User can view recommendations with environmental impact data
4. Micro-transactions enable additional recommendations

### Design System

- **Colors**: Green-focused palette with primary `hsl(130, 70%, 45%)`
- **Typography**: Clean, readable font hierarchy
- **Components**: Glass-morphism cards with subtle shadows
- **Motion**: Smooth transitions with 200ms duration

## Deployment

This app is designed to be deployed as a Base Mini App. Ensure you have:

1. Valid OnchainKit API key
2. OpenRouter/OpenAI API key for recommendations
3. Proper environment variables set in production

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
