// NewsArticle React Component - Vertical List Layout
class NewsArticle extends React.Component {
  render() {
    const { imageSrc, title, date, description, bodyParagraphs } = this.props;
    
    return React.createElement('article', {
      className: 'mb-8'
    }, [
      // Image area
      React.createElement('div', {
        key: 'image',
        className: 'mb-4'
      }, 
        imageSrc 
          ? React.createElement('img', {
              src: imageSrc,
              alt: title,
              className: 'w-full h-auto',
              onError: (e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }
            })
          : null,
        React.createElement('div', {
          key: 'fallback',
          className: 'flex items-center text-gray-400 text-sm',
          style: imageSrc ? { display: 'none' } : {}
        }, [
          React.createElement('i', {
            key: 'icon',
            className: 'fas fa-image-broken mr-2'
          }),
          React.createElement('span', {
            key: 'text'
          }, 'No Image')
        ])
      ),
      
      // Title
      React.createElement('h3', {
        key: 'title',
        className: 'font-bold text-gray-900 text-[18px] mb-2 leading-tight'
      }, title),
      
      // Date
      React.createElement('div', {
        key: 'date',
        className: 'text-gray-500 text-sm mb-4'
      }, date),
      
      // Description line
      React.createElement('div', {
        key: 'description',
        className: 'mb-6 text-sm'
      }, [
        React.createElement('span', {
          key: 'label',
          className: 'text-gray-500'
        }, 'Description: '),
        React.createElement('span', {
          key: 'value',
          className: 'text-gray-700'
        }, description)
      ]),
      
      // Body paragraphs
      React.createElement('div', {
        key: 'body',
        className: 'space-y-3'
      }, 
        bodyParagraphs.map((paragraph, index) => 
          React.createElement('p', {
            key: index,
            className: 'text-gray-700 text-sm leading-relaxed'
          }, paragraph)
        )
      )
    ]);
  }
}

// UltimasNoticias Section Component - Mobile First with Responsive Toggle
class UltimasNoticias extends React.Component {
  render() {
    const { newsItems, isMobile = true } = this.props;
    
    if (isMobile) {
      // Mobile layout - vertical list
      return React.createElement('section', {
        className: 'w-full bg-gray-100 px-6 py-12'
      }, [
        // Section title
        React.createElement('h2', {
          key: 'title',
          className: 'font-bold text-gray-900 text-[24px] mb-8'
        }, 'Últimas Noticias'),
        
                
        // Articles list
        React.createElement('div', {
          key: 'articles',
          className: 'max-w-4xl mx-auto'
        }, 
          newsItems.map((item, index) => 
            React.createElement(NewsArticle, {
              key: index,
              ...item
            })
          )
        )
      ]);
    } else {
      // Desktop layout - grid (existing behavior)
      return React.createElement('div', {
        className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
      }, 
        newsItems.map((item, index) => 
          React.createElement(NewsCard, {
            key: index,
            ...item
          })
        )
      );
    }
  }
}

// Sample data for demonstration
const sampleNewsArticles = [
  {
    imageSrc: null,
    title: "Breaking: Major Technology Announcement Changes Industry Standards",
    date: "March 15, 2024",
    description: "Technology sector updates",
    bodyParagraphs: [
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium."
    ]
  },
  {
    imageSrc: null,
    title: "New Research Reveals Surprising Environmental Benefits",
    date: "March 14, 2024",
    description: "Environmental study results",
    bodyParagraphs: [
      "Recent studies have shown significant improvements in environmental conditions across multiple regions.",
      "Scientists attribute this change to new conservation efforts and policy implementations.",
      "The data suggests a positive trend that could continue if current practices are maintained.",
      "Experts recommend expanding successful programs to other areas.",
      "Long-term monitoring will be essential to verify these preliminary findings."
    ]
  },
  {
    imageSrc: null,
    title: "Economic Growth Exceeds Expectations in Q1 2024",
    date: "March 13, 2024",
    description: "Financial market analysis",
    bodyParagraphs: [
      "Economic indicators show stronger than expected performance in the first quarter of 2024.",
      "Analysts point to several key factors driving this growth.",
      "Consumer confidence has reached new highs, contributing to increased spending.",
      "Business investments have also shown significant improvement.",
      "Market experts remain cautiously optimistic about sustained growth."
    ]
  }
];

// Function to render the Ultimas Noticias component
function renderUltimasNoticias(containerId, isMobile = true) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const root = ReactDOM.createRoot(container);
  root.render(React.createElement(UltimasNoticias, { 
    newsItems: sampleNewsArticles, 
    isMobile: isMobile 
  }));
}

// Auto-render when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Look for any element with data-ultimas-noticias attribute
  const newsContainer = document.querySelector('[data-ultimas-noticias]');
  if (newsContainer) {
    // Check if mobile based on screen width
    const isMobile = window.innerWidth < 768;
    renderUltimasNoticias(newsContainer.id || 'ultimas-noticias-container', isMobile);
  }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { NewsArticle, UltimasNoticias, renderUltimasNoticias };
}
