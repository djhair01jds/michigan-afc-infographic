import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { applyTeamFlag } from './analytics';
import { handleFeedbackSent } from './feedback';
import * as Sentry from '@sentry/react';
import posthog from 'posthog-js';
import { getCLS, getFID, getLCP, getFCP, getTTFB } from 'web-vitals';

// ============================================
// SENTRY ERROR TRACKING
// ============================================
if (process.env.REACT_APP_SENTRY_DSN) {
  Sentry.init({
    dsn: process.env.REACT_APP_SENTRY_DSN,
    environment: process.env.NODE_ENV,
    integrations: [
      Sentry.browserTracingIntegration(),
      Sentry.feedbackIntegration({
        colorScheme: "system",
        enableScreenshot: true,
        triggerLabel: 'Report a Bug or Suggest an Improvement',
        triggerAriaLabel: 'Report a Bug or Suggest an Improvement',
        formTitle: 'Report a Bug or Suggest an Improvement',
        messagePlaceholder:
          "What went wrong, or what would make this more useful? Please don't include resident names or health details.",
        emailLabel: 'Email (so we can reply)',
        submitButtonLabel: 'Send Feedback',
        successMessageText: 'Feedback sent',
        onSubmitSuccess: handleFeedbackSent,
      }),
    ],
    tracesSampleRate: 1.0,
  });
  console.log('✓ Sentry initialized');
} else {
  console.warn('⚠ Sentry DSN not found - add to .env.local');
}

// ============================================
// POSTHOG ANALYTICS
// ============================================
if (process.env.REACT_APP_POSTHOG_KEY) {
  posthog.init(process.env.REACT_APP_POSTHOG_KEY, {
    // Send directly to PostHog. The ph.adultfostercare.net proxy returns
    // Cloudflare error 1014, which blocks every event.
    api_host: 'https://us.i.posthog.com',
    ui_host: 'https://us.posthog.com',
    capture_pageview: true,
  });
  applyTeamFlag(window.location.search);
  console.log('✓ PostHog initialized');
} else {
  console.warn('⚠ PostHog key not found - add to .env.local');
}

// ============================================
// WEB VITALS MONITORING
// ============================================
const sendToAnalytics = (metric: any) => {
  console.log(`📊 Web Vital - ${metric.name}:`, metric.value, `(${metric.rating})`);
  
  // Send to PostHog if available
  if (typeof posthog !== 'undefined' && posthog.capture) {
    posthog.capture('web_vital', {
      name: metric.name,
      value: metric.value,
      rating: metric.rating,
    });
  }
};

getCLS(sendToAnalytics);
getFID(sendToAnalytics);
getLCP(sendToAnalytics);
getFCP(sendToAnalytics);
getTTFB(sendToAnalytics);

// ============================================
// RENDER APP
// ============================================
const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
