Project Name: AutoScout - The Tunisian Car Aggregator

Overview:
AutoScout is a centralized search engine designed to simplify the used car buying process in Tunisia. Instead of visiting multiple fragmented marketplaces, users can search, filter, and analyze listings from major platforms (Automobile.tn, Baniola) in one unified interface. The platform acts as a vertical search engine, driving traffic back to original sellers while providing enhanced data visualization for buyers.

Key Features:

    Multi-Source Aggregation: Real-time server-side scraping of multiple listing sites using a unified data schema.

    Intelligent Parsing Engine: A custom-built parser that uses Heuristics and Regular Expressions to extract structured data (Price, Mileage, Year) from unstructured text descriptions when standard tables are missing.

    Real-Time Price Estimator: An algorithm that analyzes live market data to calculate the Minimum, Maximum, and Average price for any specific car model, helping users spot good deals.

    Advanced Filtering: Client-side filtering for Price Range, Fuel Type, Transmission, and Source Platform.

    Modern UI/UX: Built with a mobile-first approach, featuring Dark Mode support, glassmorphism effects, and smooth layout animations.

Technical Architecture:

    Framework: Next.js 15 (App Router) with TypeScript.

    Data Fetching: API Routes acting as a proxy layer to perform server-side scraping with Cheerio.

    State Management: TanStack Query (React Query) for caching, optimistic updates, and managing async scraping states.

    Styling: Tailwind CSS with shadcn/ui components for an accessible, consistent design system.

    Optimization: Implements suppressHydrationWarning strategies to handle browser extension conflicts and utilizes Next.js Image Optimization for external assets.

Challenges Solved:

    Dynamic DOM Structures: The scraper adapts to different HTML layouts (e.g., distinguishing between "Pro Sellers" and private listings to avoid 404 errors).

    Data Sanitization: Handling inconsistent currency formatting (TND vs DT) and extracting phone numbers buried in description text.

    Legal/Ethical Compliance: Structured as a search index with direct canonical links to sources, ensuring fair use and traffic redirection.