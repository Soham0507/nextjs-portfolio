import React from 'react'

const blogPosts = [
  {
    url: 'https://medium.com/@sohammh22comp/the-rising-importance-of-text-generation-in-creative-industries-5a6e82614181',
    title: 'The Rising Importance of Text Generation in Creative Industries',
    description: 'Explore how text generation AI is revolutionizing creative fields by enabling faster content creation, enhancing storytelling, and opening new avenues for artistic expression.',
    image: 'https://miro.medium.com/v2/resize:fit:2200/format:webp/0*pTaW5uc2AxozsPhg.jpg',
  },
  {
    url: 'https://medium.com/@sohammh22comp/hands-on-with-gemini-2-5-pro-just-prompt-and-detect-objects-instantly-6798c6f56648',
    title: 'Hands-on with Gemini 2.5 Pro: Just Prompt and Detect Objects Instantly',
    description: 'A practical guide to using Gemini 2.5 Pro for real-time object detection, highlighting its ease of use, accuracy, and potential applications in various industries.',
    image: 'https://miro.medium.com/v2/resize:fit:1100/format:webp/0*Hd-3JcsY9YKotUgs'
  },
  {
    url: 'https://medium.com/@sohammh22comp/from-pixels-to-smarts-how-future-gen-ai-is-powering-object-detection-5d31b5200b40',
    title: 'From Pixels to Smarts: How Future Gen AI is Powering Object Detection',
    description: 'Delve into the advancements in AI-powered object detection, exploring how next-generation models are transforming image analysis and automation.',
    image: 'https://miro.medium.com/v2/resize:fit:4800/format:webp/0*HlCYNhYNQdVpaAbO.png'
  }
]

const blog = () => {
  return (
    <section id="blog" className="w-full px-16 py-16 bg-gradient-to-tr from-blue-50 via-purple-50 to-pink-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-16">
          <h4 className="text-indigo-600 uppercase tracking-widest font-semibold mb-2">Latest Insights</h4>
          <h2 className="text-5xl font-extrabold text-gray-900">Explore My Blog</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Dive into articles on AI, technology, and innovation that inspire and inform.
          </p>
        </header>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-20">
          {blogPosts.map((post, index) => (
            <article key={index} className="bg-white rounded-2xl shadow-lg p-4 transform transition duration-500 hover:scale-105 hover:shadow-2xl">
              <a href={post.url} target="_blank" rel="noopener noreferrer" className="block">
                <img src={post.image} alt={post.title} className="w-full h-40 object-cover rounded-lg mb-2" />
                <h3 className="text-2xl font-bold text-indigo-700 mb-2">{post.title}</h3>
                <p className="text-gray-700 mb-3">{post.description}</p>
                <span className="inline-block text-indigo-600 font-semibold hover:text-indigo-800">
                  Read More &rarr;
                </span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default blog
