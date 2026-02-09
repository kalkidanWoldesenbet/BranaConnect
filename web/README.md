# Berana Connect Web

This is the web application for Berana Connect, built with Next.js, Supabase, and Tailwind CSS.

## Getting Started

### Prerequisites

- Node.js installed
- A Supabase project set up

### Installation

1.  Navigate to the project directory:
    ```bash
    cd web
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up environment variables:
    -   Copy `.env.local.example` to `.env.local`:
        ```bash
        cp .env.local.example .env.local
        ```
    -   Fill in your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` from your Supabase project settings.

### Running the Development Server

To start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Database Setup

1.  Go to your Supabase Dashboard > SQL Editor.
2.  Copy the content of `supabase/schema.sql`.
3.  Run the SQL script to set up tables and security policies.

## Project Structure

-   `src/app`: Application routes and pages
-   `src/components`: Reusable React components
    -   `ui`: Basic UI elements (buttons, inputs)
-   `src/lib`: Utility functions
-   `src/utils/supabase`: Supabase clients (client, server, middleware)

## Learn More

To learn more about Next.js, take a look at the following resources:

-   [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
-   [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.
