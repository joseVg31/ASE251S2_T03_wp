// NewsCard React Component
class NewsCard extends React.Component {
  render() {
    const { imageSrc, title, date, description, bodyText } = this.props;
    
    return React.createElement('div', {
      className: 'bg-gray-50 rounded-2xl overflow-hidden flex flex-col h-full'
    }, [
      // Image section
      React.createElement('div', {
        key: 'image',
        className: 'aspect-[4/3] bg-gray-200 rounded-t-2xl overflow-hidden relative'
      }, 
        imageSrc 
          ? React.createElement('img', {
              src: imageSrc,
              alt: title,
              className: 'w-full h-full object-cover',
              onError: (e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }
            })
          : null,
        React.createElement('div', {
          key: 'placeholder',
          className: 'w-full h-full flex items-center justify-center text-gray-400',
          style: imageSrc ? { display: 'none' } : {}
        }, [
          React.createElement('i', {
            key: 'icon',
            className: 'fas fa-image text-4xl mb-2'
          }),
          React.createElement('span', {
            key: 'text',
            className: 'text-sm'
          }, 'No Image')
        ])
      ),
      
      // Content section
      React.createElement('div', {
        key: 'content',
        className: 'p-6 flex-1 flex flex-col'
      }, [
        // Title
        React.createElement('h3', {
          key: 'title',
          className: 'text-[22px] font-bold text-black mb-2 line-clamp-2 leading-tight',
          title: title
        }, title),
        
        // Date
        React.createElement('div', {
          key: 'date',
          className: 'text-[12px] text-gray-500 mb-4'
        }, date),
        
        // Description line
        React.createElement('div', {
          key: 'description',
          className: 'flex items-center mb-4'
        }, [
          React.createElement('span', {
            key: 'label',
            className: 'font-semibold text-gray-600 mr-2 text-sm'
          }, 'Description:'),
          React.createElement('span', {
            key: 'value',
            className: 'text-gray-600 text-sm truncate flex-1'
          }, description)
        ]),
        
        // Body text lines
        React.createElement('div', {
          key: 'body',
          className: 'flex-1'
        }, 
          bodyText.split('\n').slice(0, 5).map((line, index) => 
            React.createElement('p', {
              key: index,
              className: 'text-[13px] text-gray-400 mb-1 leading-relaxed'
            }, line || '\u00A0')
          )
        )
      ])
    ]);
  }
}

// LatestNews Section Component
class LatestNews extends React.Component {
  render() {
    const { newsItems } = this.props;
    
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

// Sample data for demonstration
const sampleNewsItems = [
  {
    imageSrc: null,
    title: "Breaking: Major Technology Announcement Changes Industry Standards",
    date: "March 15, 2024",
    description: "Technology sector updates",
    bodyText: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.\nDuis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.\nExcepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.\nSed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.\nNemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit."
  },
  {
    imageSrc: null,
    title: "New Research Reveals Surprising Environmental Benefits",
    date: "March 14, 2024",
    description: "Environmental study results",
    bodyText: "Recent studies have shown significant improvements in environmental conditions across multiple regions. Scientists attribute this change to new conservation efforts and policy implementations.\nThe data suggests a positive trend that could continue if current practices are maintained.\nExperts recommend expanding successful programs to other areas.\nLong-term monitoring will be essential to verify these preliminary findings.\nStakeholders are encouraged to participate in ongoing initiatives."
  },
  {
    imageSrc: null,
    title: "Economic Growth Exceeds Expectations in Q1 2024",
    date: "March 13, 2024",
    description: "Financial market analysis",
    bodyText: "Economic indicators show stronger than expected performance in the first quarter of 2024. Analysts point to several key factors driving this growth.\nConsumer confidence has reached new highs, contributing to increased spending across various sectors.\nBusiness investments have also shown significant improvement compared to previous periods.\nInternational trade has rebounded strongly following recent policy changes.\nMarket experts remain cautiously optimistic about sustained growth throughout the year."
  }
];

// Function to render the Latest News component
function renderLatestNews(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const root = ReactDOM.createRoot(container);
  root.render(React.createElement(LatestNews, { newsItems: sampleNewsItems }));
}

// Auto-render when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Look for any element with data-latest-news attribute
  const newsContainer = document.querySelector('[data-latest-news]');
  if (newsContainer) {
    renderLatestNews(newsContainer.id || 'latest-news-container');
  }
});

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { NewsCard, LatestNews, renderLatestNews };
}
