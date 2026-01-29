This is a calculators app where I want to add a bunch of calculators, primarily in the financial and investment and few other segments (need suggestions). 

Create a detailed plan on overall architecture, the key features that I should add etc etc. I want it to be accessed both anonymously as well as via authenticated user accounts.
We need to retain states if authenticated users have calculated a bunch of things across a bunch of calculators. All of those things should be optionally stored, which can be accessed later.

Design goals:
. Clean, extremely modern, responsive design
. Easy to use and navigate for all users across all the different calculators
. Fast loading times
. SEO friendly
. Accessible
. Performance optimized
. Mobile friendly
. Desktop friendly
. Dark mode
. Light mode

Tech Stack:
. Monorepo structure using Turborepo (https://turbo.build/repo/docs/getting-started/installation)
. Next.js for frontend and backend
. Shadcn UI (https://ui.shadcn.com/) for components 
[ bunx --bun shadcn@latest create --preset "https://ui.shadcn.com/init?base=radix&style=vega&baseColor=neutral&theme=fuchsia&iconLibrary=lucide&font=noto-sans&menuAccent=subtle&menuColor=default&radius=default&template=next" --template next]
. Tailwind CSS (https://tailwindcss.com/) for styling
. TypeScript for type safety
. Convex (https://www.convex.dev/) for database and api endpoints
. bun for package manager
. Clerk (https://clerk.com/) for user authentication.
. Vercel for deployment
. GitHub for code hosting