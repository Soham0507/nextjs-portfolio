import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';

// @ts-ignore
import About from './components/About';
// @ts-ignore
import Header from './components/Header';
// @ts-ignore
import Navbar from './components/Navbar';
// @ts-ignore
import Services from './components/Services';
// @ts-ignore
import Work from './components/Work';
// @ts-ignore
import Contact from './components/Contact';
// @ts-ignore
import Footer from './components/Footer';
// @ts-ignore
import Certificates from './components/Certificates';
// @ts-ignore
import Internship from './components/internship';
// @ts-ignore
import Blog from './components/blog';

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="dark bg-background text-foreground min-h-[100dvh] font-sans selection:bg-primary/30 selection:text-primary-foreground relative">
      <Navbar />
      <main className="pt-24 lg:pt-32 relative flex flex-col gap-24 lg:gap-40 px-4 md:px-12 lg:px-24 w-full max-w-[1400px] mx-auto overflow-hidden">
        {/* Subtle grid background */}
        <div className="fixed inset-0 z-[-1] bg-[linear-gradient(to_right,hsl(var(--muted))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--muted))_1px,transparent_1px)] bg-[size:32px_32px] opacity-20"></div>
        
        {/* Radial gradients for depth */}
        <div className="fixed top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none z-[-1]"></div>
        <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none z-[-1]"></div>

        <Header />
        <About />
        <Internship />
        <Services />
        <Work />
        <Certificates />
        <Blog />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
