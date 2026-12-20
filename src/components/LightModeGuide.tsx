import React from 'react';
import {
  CheckCircle2,
  FilePlus2,
  QrCode,
  ShieldCheck,
  Sun,
  Wallet
} from 'lucide-react';
import type { GuideTabContent } from '../data/content';
import { RecyV2Logo } from './RecyLogos';

interface LightModeGuideProps {
  tabs: GuideTabContent[];
  activeTabId: GuideTabContent['id'];
  onSelectTab: (id: GuideTabContent['id']) => void;
  lightLabel: string;
  standardLabel: string;
  isDayMode: boolean;
}

const TAB_ICONS: Record<GuideTabContent['id'], React.ReactNode> = {
  wallet: <Wallet size={17} />,
  report: <FilePlus2 size={17} />,
  validate: <ShieldCheck size={17} />,
  trade: <QrCode size={17} />
};

export const LightModeGuide: React.FC<LightModeGuideProps> = ({
  tabs,
  activeTabId,
  onSelectTab,
  lightLabel,
  standardLabel,
  isDayMode
}) => {
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <div className="guide-shell">
      {/* 4 Step Tabs */}
      <div className="guide-tabs" role="tablist" aria-label="app.recy.life steps">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`guide-tab-btn brand-heading ${isActive ? 'is-active' : ''}`}
              onClick={() => onSelectTab(tab.id)}
            >
              <span className="guide-tab-icon">{TAB_ICONS[tab.id]}</span>
              <span>{tab.tabLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Guide Panel */}
      <div className="guide-panel" role="tabpanel">
        <div className="guide-panel-text">
          <div className="guide-panel-meta">
            <span className="pill-emerald">{activeTab.badge}</span>
          </div>
          <h3 className="brand-heading guide-panel-title">{activeTab.headline}</h3>
          <p className="guide-panel-summary">{activeTab.summary}</p>

          <ol className="guide-step-list">
            {activeTab.steps.map((step) => (
              <li key={step.number} className="guide-step-item">
                <span className="guide-step-num brand-heading">{step.number}</span>
                <div className="guide-step-copy">
                  <strong className="brand-heading">{step.title}</strong>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="guide-tip-box">
            <CheckCircle2 size={19} className="guide-tip-icon" />
            <div>
              <strong className="brand-heading">{activeTab.tipTitle}: </strong>
              <span>{activeTab.tipBody}</span>
            </div>
          </div>
        </div>

        {/* Friendly Visual Phone Preview of app.recy.life on Light Mode */}
        <div className="guide-mockup-wrap" aria-hidden="true">
          <div className="phone-frame">
            <div className="phone-notch" />
            <div className="phone-top-bar">
              <div className="phone-brand">
                <RecyV2Logo height={24} isDayMode={true} />
              </div>
              <div className="phone-controls">
                <span className="phone-sun-chip" title="Day Mode">
                  <Sun size={12} />
                </span>
                <div className="phone-mode-pill">
                  <span className="phone-mode-off">{standardLabel}</span>
                  <span className="phone-mode-on">{lightLabel}</span>
                </div>
              </div>
            </div>

            <div className="phone-url-bar">
              <span className="phone-lock-dot" />
              <span>{activeTab.mockup.screenTitle}</span>
            </div>

            <div className="phone-screen-body">
              <div className="phone-screen-tag brand-heading">
                {TAB_ICONS[activeTab.id]}
                <span>{activeTab.mockup.activeTabLabel}</span>
              </div>

              <div className="phone-field-card">
                <div className="phone-field-primary">{activeTab.mockup.primaryLabel}</div>
                <div className="phone-field-secondary">{activeTab.mockup.secondaryLabel}</div>
              </div>

              {activeTab.id === 'trade' && (
                <div className="phone-qr-preview">
                  <QrCode size={58} strokeWidth={1.6} />
                  <span>QR Code cRECY</span>
                </div>
              )}

              <div className="phone-highlight-pill">{activeTab.mockup.highlightPill}</div>

              <div className="phone-action-btn brand-heading">
                {activeTab.mockup.actionButton}
              </div>

              <p className="phone-helper-note">{activeTab.mockup.helperNote}</p>
            </div>
          </div>
          {!isDayMode && (
            <div className="phone-theme-caption">
              app.recy.life • Light + Day Mode
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
