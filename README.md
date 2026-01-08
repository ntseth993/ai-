#  AI Hub - Free AI Tools Platform

An all-in-one platform giving users access to 12+ AI tools (Claude, Gemini, ChatGPT, Grok, and more) after creating a free account.

## Features

 **12+ AI Tools Integrated**
- Claude AI
- Google Gemini
- Grok (xAI)
- ChatGPT (OpenAI)
- Microsoft Copilot
- Perplexity AI
- Midjourney (Pro)
- DALL-E 3 (Pro)
- Stable Diffusion
- Eleven Labs (Pro)
- Runway (Premium)
- LLaMA

 **Subscription Tiers**
- **Free**: Access to 8 AI tools
- **Pro**: Access to 11 AI tools
- **Premium**: Access to all 12 AI tools

 **User Authentication**
- Secure signup/login
- User dashboard
- Subscription management

 **Dashboard**
- Browse all available tools
- Search and filter by category
- View tool details and features
- One-click access to any AI tool

## Tech Stack

- **Frontend**: Next.js 15 with React
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Package Manager**: npm

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone or navigate to the project**
   `ash
   cd ai-free-to-all
   `

2. **Install dependencies**
   `ash
   npm install
   `

3. **Run the development server**
   `ash
   npm run dev
   `

4. **Open your browser**
   - Visit http://localhost:3000

## Project Structure

`
src/
 app/
    page.tsx                 # Home page
    auth/
       signup/page.tsx      # Sign up page
       login/page.tsx       # Login page
    dashboard/
        page.tsx             # Main dashboard
        tools/[id]/page.tsx  # Individual tool page
 components/                  # Reusable React components
 lib/
    mockDatabase.ts          # Mock data and user functions
 types/
     index.ts                 # TypeScript type definitions
`

## Features in Development

- API integrations with actual AI providers
- Real API key management
- Payment processing for upgrades
- User profile settings
- Usage statistics and analytics
- Tool history and favorites
- Team collaboration features

## Authentication Flow

1. User signs up with email and password
2. Account created with FREE tier
3. User can immediately access free AI tools
4. Upgrade available to unlock Pro and Premium features

## Available Routes

- / - Home page
- /auth/signup - User registration
- /auth/login - User login
- /dashboard - Main dashboard with all tools
- /dashboard/tools/:id - Individual tool detail page

## Future Enhancements

- [ ] Real database (MongoDB/PostgreSQL)
- [ ] OAuth2 authentication
- [ ] Direct API integrations
- [ ] Usage rate limiting per tier
- [ ] User profile and settings
- [ ] Payment gateway integration
- [ ] Team/organization support
- [ ] API key management for each tool
- [ ] Chat history and bookmarks
- [ ] Advanced analytics

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use this project for any purpose

## Support

For support, email support@aihub.local or open an issue in the repository.

---

**Note**: This is a demo/MVP application. Real AI integrations and API keys will need to be implemented based on each provider's documentation.
