import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { motion } from 'framer-motion';

// @ts-ignore - migrated Next.js components, not fully typed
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

const fadeUpVariant = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9 } },
};

function Home() {
  return (
    <>
      <Navbar />
      <div className="pt-28">
        <motion.div initial="hidden" animate="visible" variants={fadeUpVariant}>
          <Header />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <About />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <Internship />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <Services />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <Work />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <Certificates />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <Blog />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <Contact />
        </motion.div>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ amount: 0.3 }}
          variants={fadeUpVariant}
        >
          <Footer />
        </motion.div>
      </div>
    </>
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
