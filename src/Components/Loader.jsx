import React from 'react';

const HeadlineMarqueeLoader = () => {
  return (
    <>
      <style>
        {`
          .loader-section {
              display: flex;
              flex-direction: column;
              align-items: center;
              gap: 1.5rem; 
              padding: 2rem;
              background-color: #ffffff;
              border-radius: 1rem;
              box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
              width: 90%;
              max-width: 400px;
          }

          .loader-title {
              font-size: 1.5rem; /* Larger title font */
              font-weight: 600; /* Semi-bold */
              color: #333; /* Darker text color */
              margin-bottom: 0.5rem;
              text-align: center;
          }
          .marquee-loader {
              width: 100%;
              overflow: hidden;
              white-space: nowrap;
              box-sizing: border-box;
              font-size: 1.25rem;
              font-weight: 600;
              color: #ef4444; /* Red for news */
              border: 2px solid #ef4444;
              border-radius: 0.5rem;
              padding: 0.5rem 0;
          }

          .marquee-content {
              display: inline-block;
              padding-left: 100%; /* Start content off-screen to the right */
              animation: marquee 10s linear infinite; /* Animation for scrolling */
          }

          @keyframes marquee {
              0% { transform: translateX(0); } /* Start at original position */
              100% { transform: translateX(-100%); } /* Scroll completely off-screen to the left */
          }

          /* Responsive adjustments */
          @media (min-width: 640px) { /* Small screens and up */
              .loader-section {
                  padding: 2.5rem;
              }
          }
        `}
      </style>

      {/* Main loader structure */}
      <div className="loader-section">
        <h2 className="loader-title"></h2>
        <div className="marquee-loader">
          <div className="marquee-content">
            Loading Latest News Updates... Breaking News... World Events...
          </div>
        </div>
      </div>
    </>
  );
};

export default HeadlineMarqueeLoader;