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
import CustomCursor from './components/CustomCursor';
// @ts-ignore
import ScrollProgress from './components/ScrollProgress';
// @ts-ignore
import BootSequence from './components/BootSequence';
// @ts-ignore
import ParticleField from './components/ParticleField';
// @ts-ignore
import ClickRipple from './components/ClickRipple';
// @ts-ignore
import Skills from './components/Skills';
// @ts-ignore
import Services from './components/Services';
// @ts-ignore
import Projects from './components/Projects';
// @ts-ignore
import Contact from './components/Contact';
// @ts-ignore
import Footer from './components/Footer';
// @ts-ignore
import Certificates from './components/Certificates';
// @ts-ignore
import Education from './components/Education';
// @ts-ignore
import Blog from './components/blog';

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="dark bg-background text-foreground min-h-[100dvh] font-sans selection:bg-primary/30 selection:text-primary-foreground relative">
      <BootSequence />
      <CustomCursor />
      <ClickRipple />
      <ScrollProgress />
      <ParticleField />
      <Navbar />
      <main className="pt-24 lg:pt-32 relative flex flex-col gap-24 lg:gap-40 px-4 md:px-12 lg:px-24 w-full max-w-[1400px] mx-auto overflow-hidden">
        {/* Neon gradient mesh — drifting glow orbs behind the particle field */}
        <div className="fixed top-[-10%] right-[-10%] w-[700px] h-[700px] bg-primary/15 blur-[160px] rounded-full pointer-events-none z-[-2]"></div>
        <div className="fixed top-[30%] left-[-15%] w-[600px] h-[600px] bg-secondary/15 blur-[160px] rounded-full pointer-events-none z-[-2]"></div>
        <div className="fixed bottom-[-10%] right-[10%] w-[650px] h-[650px] bg-accent/15 blur-[160px] rounded-full pointer-events-none z-[-2]"></div>

        <Header />
        <About />
        <Skills />
        <Education />
        <Services />
        <Projects />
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
