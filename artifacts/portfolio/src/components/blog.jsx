import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BookOpen } from 'lucide-react';

const blogPosts = [
  {
    url: 'https://medium.com/@sohammh22comp/the-rising-importance-of-text-generation-in-creative-industries-5a6e82614181',
    title: 'The Rising Importance of Text Generation in Creative Industries',
    description: 'Explore how text generation AI is revolutionizing creative fields by enabling faster content creation, enhancing storytelling, and opening new avenues for artistic expression.',
    image: 'https://miro.medium.com/v2/resize:fit:2200/format:webp/0*pTaW5uc2AxozsPhg.jpg',
    date: 'Oct 2023',
    readTime: '5 min read'
  },
  {
    url: 'https://medium.com/@sohammh22comp/hands-on-with-gemini-2-5-pro-just-prompt-and-detect-objects-instantly-6798c6f56648',
    title: 'Hands-on with Gemini 2.5 Pro: Just Prompt and Detect Objects Instantly',
    description: 'A practical guide to using Gemini 2.5 Pro for real-time object detection, highlighting its ease of use, accuracy, and potential applications in various industries.',
    image: 'https://miro.medium.com/v2/resize:fit:1100/format:webp/0*Hd-3JcsY9YKotUgs',
    date: 'Nov 2023',
    readTime: '7 min read'
  },
  {
    url: 'https://medium.com/@sohammh22comp/from-pixels-to-smarts-how-future-gen-ai-is-powering-object-detection-5d31b5200b40',
    title: 'From Pixels to Smarts: How Future Gen AI is Powering Object Detection',
    description: 'Delve into the advancements in AI-powered object detection, exploring how next-generation models are transforming image analysis and automation.',
    image: 'https://miro.medium.com/v2/resize:fit:4800/format:webp/0*HlCYNhYNQdVpaAbO.png',
    date: 'Dec 2023',
    readTime: '6 min read'
  }
];

const Blog = () => {
  return (
    <section id="blog" className="w-full scroll-mt-24">
      <div className="flex flex-col gap-4 mb-12">
        <span className="font-mono text-secondary">06. // WRITINGS</span>
        <h2 className="text-3xl md:text-5xl font-bold text-foreground flex items-center gap-4">
          Tech Insights
          <BookOpen className="text-primary hidden md:block" size={36} />
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post, index) => (
          <motion.a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            key={index}
            className="group flex flex-col bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 transition-colors"
          >
            <div className="h-48 overflow-hidden relative border-b border-border">
              <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors z-10"></div>
              <img 
                src={post.image} 
                alt={post.title} 
                className="w-full h-full object-cover filter grayscale-[0.5] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500" 
              />
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <div className="flex items-center justify-between text-xs font-mono text-muted-foreground mb-4">
                <span>{post.date}</span>
                <span>{post.readTime}</span>
              </div>
              
              <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              
              <p className="text-sm text-muted-foreground mb-6 line-clamp-3 flex-grow">
                {post.description}
              </p>
              
              <div className="inline-flex items-center gap-2 text-sm font-mono text-foreground mt-auto">
                Read Article
                <ArrowRight size={16} className="text-primary transition-transform group-hover:translate-x-1" />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Blog;
