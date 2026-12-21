import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ExternalLink,
  Filter,
  MapPin,
  Recycle,
  RefreshCw,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  X
} from 'lucide-react';
import type { PageContent } from '../data/content';
import {
  DEFAULT_COMMUNITY_SHEET_ID,
  fetchCommunityMembers,
  getCommunitySheetEditUrl,
  normalizeContactUrl,
  type CommunityMember
} from '../services/communitySheet';
import { BrandSafeText } from './BrandSafeText';

export type ActionFilter = 'all' | 'buy' | 'use' | 'generate';

interface CommunityDirectoryProps {
  copy: PageContent['community'];
}

export const CommunityDirectory: React.FC<CommunityDirectoryProps> = ({ copy }) => {
  const [members, setMembers] = useState<CommunityMember[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filtersOpen, setFiltersOpen] = useState<boolean>(true);
  const [selectedCity, setSelectedCity] = useState<string>('ALL');
  const [actionFilter, setActionFilter] = useState<ActionFilter>('all');

  const loadMembers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchCommunityMembers(DEFAULT_COMMUNITY_SHEET_ID);
      setMembers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadMembers();
  }, [loadMembers]);

  const cityOptions = useMemo(() => {
    const counts = new Map<string, number>();
    for (const m of members) {
      counts.set(m.city, (counts.get(m.city) || 0) + 1);
    }
    return Array.from(counts.entries())
      .sort((a, b) => a[0].localeCompare(b[0], 'pt-BR'))
      .map(([city, count]) => ({ city, count }));
  }, [members]);

  const filteredMembers = useMemo(() => {
    return members.filter((m) => {
      if (selectedCity !== 'ALL' && m.city !== selectedCity) return false;
      if (actionFilter === 'buy' && !m.sellsCrecy) return false;
      if (actionFilter === 'use' && !m.acceptsCrecy) return false;
      if (actionFilter === 'generate' && !m.generatesCrecy) return false;
      return true;
    });
  }, [members, selectedCity, actionFilter]);

  const activeFilterCount =
    (selectedCity !== 'ALL' ? 1 : 0) + (actionFilter !== 'all' ? 1 : 0);

  const handleResetFilters = () => {
    setSelectedCity('ALL');
    setActionFilter('all');
  };

  const countsByRole = useMemo(() => {
    const inCity = selectedCity === 'ALL' ? members : members.filter((m) => m.city === selectedCity);
    return {
      all: inCity.length,
      buy: inCity.filter((m) => m.sellsCrecy).length,
      use: inCity.filter((m) => m.acceptsCrecy).length,
      generate: inCity.filter((m) => m.generatesCrecy).length
    };
  }, [members, selectedCity]);

  return (
    <div className="community-directory">
      {/* Top Toolbar with Prominent Filter Toggle Button & Refresh */}
      <div className="community-toolbar">
        <div className="community-toolbar-left">
          <button
            type="button"
            className={`community-filter-toggle brand-heading ${
              filtersOpen || activeFilterCount > 0 ? 'is-active' : ''
            }`}
            onClick={() => setFiltersOpen((prev) => !prev)}
            aria-expanded={filtersOpen}
            aria-controls="community-filter-panel"
          >
            <SlidersHorizontal size={16} />
            <span>{copy.filterButton}</span>
            {activeFilterCount > 0 && (
              <span className="community-filter-count notranslate" translate="no">
                {activeFilterCount}
              </span>
            )}
          </button>

          {!loading && !error && (
            <span
              key={`${filteredMembers.length}-${selectedCity}`}
              className="community-results-meta"
            >
              <BrandSafeText
                text={copy.resultsCount(
                  filteredMembers.length,
                  selectedCity === 'ALL' ? null : selectedCity
                )}
              />
            </span>
          )}
        </div>

        <div className="community-toolbar-right">
          {activeFilterCount > 0 && (
            <button
              type="button"
              className="community-clear-btn brand-heading"
              onClick={handleResetFilters}
            >
              <X size={14} />
              <span>{copy.clearFilters}</span>
            </button>
          )}

          <button
            type="button"
            className="community-refresh-btn brand-heading"
            onClick={() => void loadMembers()}
            disabled={loading}
            title={copy.refreshLabel}
          >
            <RefreshCw size={14} className={loading ? 'icon-spin' : ''} />
            <span>{copy.refreshLabel}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Filter Panel: City + Buy cRECYs / Use cRECYs / Generated */}
      {filtersOpen && (
        <div id="community-filter-panel" className="community-filter-panel">
          <div className="community-filter-group">
            <label htmlFor="community-city-select" className="community-filter-label brand-heading">
              <MapPin size={15} />
              <span>{copy.cityFilterLabel}</span>
            </label>
            <select
              id="community-city-select"
              className="community-city-select"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="ALL">
                {copy.allCitiesOption} ({members.length})
              </option>
              {cityOptions.map((opt) => (
                <option key={opt.city} value={opt.city}>
                  {opt.city} ({opt.count})
                </option>
              ))}
            </select>
          </div>

          <div className="community-filter-group community-filter-group-actions">
            <span className="community-filter-label brand-heading">
              <Filter size={15} />
              <span>{copy.actionFilterLabel}</span>
            </span>
            <div className="community-action-pills" role="group" aria-label={copy.actionFilterLabel}>
              <button
                type="button"
                className={`community-action-pill brand-heading ${
                  actionFilter === 'all' ? 'is-active' : ''
                }`}
                onClick={() => setActionFilter('all')}
                aria-pressed={actionFilter === 'all'}
              >
                <span>{copy.filterAll}</span>
                <span className="pill-mini-count notranslate" translate="no">
                  {countsByRole.all}
                </span>
              </button>

              <button
                type="button"
                className={`community-action-pill brand-heading ${
                  actionFilter === 'buy' ? 'is-active' : ''
                }`}
                onClick={() => setActionFilter('buy')}
                aria-pressed={actionFilter === 'buy'}
              >
                <ShoppingBag size={14} />
                <span>
                  <BrandSafeText text={copy.filterBuy} />
                </span>
                <span className="pill-mini-count notranslate" translate="no">
                  {countsByRole.buy}
                </span>
              </button>

              <button
                type="button"
                className={`community-action-pill brand-heading ${
                  actionFilter === 'use' ? 'is-active' : ''
                }`}
                onClick={() => setActionFilter('use')}
                aria-pressed={actionFilter === 'use'}
              >
                <Store size={14} />
                <span>
                  <BrandSafeText text={copy.filterUse} />
                </span>
                <span className="pill-mini-count notranslate" translate="no">
                  {countsByRole.use}
                </span>
              </button>

              <button
                type="button"
                className={`community-action-pill brand-heading ${
                  actionFilter === 'generate' ? 'is-active' : ''
                }`}
                onClick={() => setActionFilter('generate')}
                aria-pressed={actionFilter === 'generate'}
              >
                <Recycle size={14} />
                <span>
                  <BrandSafeText text={copy.filterGenerate} />
                </span>
                <span className="pill-mini-count notranslate" translate="no">
                  {countsByRole.generate}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="community-grid" aria-busy="true" aria-label={copy.loadingText}>
          {[0, 1, 2].map((skeleton) => (
            <div key={skeleton} className="member-card member-card-skeleton">
              <div className="skeleton-line skeleton-short" />
              <div className="skeleton-line skeleton-title" />
              <div className="skeleton-line skeleton-body" />
              <div className="skeleton-line skeleton-body-sm" />
            </div>
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div className="community-state-box">
          <AlertCircle size={24} className="community-state-icon" />
          <div>
            <strong className="brand-heading">{copy.errorTitle}</strong>
            <p>{copy.errorBody}</p>
          </div>
          <button
            type="button"
            className="btn-primary btn-sm brand-heading"
            onClick={() => void loadMembers()}
          >
            <RefreshCw size={14} />
            <span>{copy.retryButton}</span>
          </button>
        </div>
      )}

      {/* Empty Filter State */}
      {!loading && !error && filteredMembers.length === 0 && (
        <div className="community-state-box">
          <MapPin size={24} className="community-state-icon" />
          <div>
            <strong className="brand-heading">{copy.emptyTitle}</strong>
            <p>{copy.emptyBody}</p>
          </div>
          {activeFilterCount > 0 && (
            <button
              type="button"
              className="btn-secondary btn-sm brand-heading"
              onClick={handleResetFilters}
            >
              <span>{copy.clearFilters}</span>
            </button>
          )}
        </div>
      )}

      {/* Live Directory Cards (Portuguese source, auto-translated via Google Translate) */}
      {!loading && !error && filteredMembers.length > 0 && (
        <div className="community-grid">
          {filteredMembers.map((member) => {
            const description = member.descriptionPt || member.descriptionEn;
            const contact = normalizeContactUrl(member.contactLink);
            const locationText = [
              member.address,
              member.state ? `${member.city}, ${member.state}` : member.city
            ]
              .filter(Boolean)
              .join(' • ');

            return (
              <article key={member.id} className="member-card">
                <div className="member-card-top">
                  {member.category && (
                    <span className="member-category-chip brand-heading">
                      <BrandSafeText text={member.category} />
                    </span>
                  )}
                  <span className="member-city-tag notranslate" translate="no">
                    <MapPin size={13} />
                    <span>{member.state ? `${member.city}, ${member.state}` : member.city}</span>
                  </span>
                </div>

                <h3 className="member-card-name brand-heading notranslate" translate="no">
                  {member.name}
                </h3>

                {/* Role Badges: Generated, Sold (Buy), Accepted (Use) */}
                <div className="member-badges">
                  {member.generatesCrecy && (
                    <span className="member-role-badge badge-generate brand-heading">
                      <Recycle size={13} />
                      <span>
                        <BrandSafeText text={copy.badgeGenerate} />
                      </span>
                    </span>
                  )}
                  {member.sellsCrecy && (
                    <span className="member-role-badge badge-buy brand-heading">
                      <ShoppingBag size={13} />
                      <span>
                        <BrandSafeText text={copy.badgeBuy} />
                      </span>
                    </span>
                  )}
                  {member.acceptsCrecy && (
                    <span className="member-role-badge badge-use brand-heading">
                      <Store size={13} />
                      <span>
                        <BrandSafeText text={copy.badgeUse} />
                      </span>
                    </span>
                  )}
                </div>

                {description && (
                  <p className="member-card-desc">
                    <BrandSafeText text={description} />
                  </p>
                )}

                <div className="member-card-footer">
                  <span className="member-address notranslate" translate="no">
                    {locationText}
                  </span>
                  {contact && (
                    <a
                      href={contact.href}
                      target="_blank"
                      rel="noreferrer"
                      className="member-contact-link brand-heading"
                    >
                      <span>{copy.visitLinkLabel}</span>
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Sheet Live Source Footer Note */}
      <div className="community-source-note">
        <span>
          <BrandSafeText text={copy.liveSheetNote} />
        </span>
        {DEFAULT_COMMUNITY_SHEET_ID !== '__RECY_COMMUNITY_SHEET_ID__' && (
          <a
            href={getCommunitySheetEditUrl(DEFAULT_COMMUNITY_SHEET_ID)}
            target="_blank"
            rel="noreferrer"
            className="community-sheet-link brand-heading"
          >
            <span>{copy.openSheetLabel}</span>
            <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
};
