import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ExternalLink,
  Scale,
  X,
} from 'lucide-react';
import {
  SAKINAH_ARTICLES,
  SAKINAH_CATEGORIES,
  SAKINAH_FAQS,
  STATE_MAS_KAHWIN_RATES,
} from '../data/constants';
import { SakinahArticle, SakinahCategory } from '../types';
import { formatRinggit } from '../utils/profileHelpers';

export function SakinahHubView() {
  const [selectedCategory, setSelectedCategory] = useState<
    'All' | SakinahCategory
  >('All');
  const [activeArticle, setActiveArticle] = useState<SakinahArticle | null>(
    null
  );
  const [openFaqId, setOpenFaqId] = useState<string | null>(
    SAKINAH_FAQS[0]?.id ?? null
  );

  const filteredArticles = useMemo(() => {
    if (selectedCategory === 'All') return SAKINAH_ARTICLES;
    return SAKINAH_ARTICLES.filter((a) => a.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 space-y-6">
      <div>
        <p className="text-xs font-semibold tracking-wider text-[#AD873E]">
          Official Marriage &amp; Premarital Resource Center
        </p>
        <h1 className="font-display mt-1 text-3xl font-bold text-[#4A153B] sm:text-4xl text-balance">
          Sakinah Hub
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm text-[#5E5058]">
          Verified Malaysian state portals, civil registration procedures, Shafi&apos;i munakahat guidance, and Islamic Family Law summaries for couples preparing for marriage.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {SAKINAH_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-[#4A153B] text-white'
                  : 'border border-[#E6DFD6] bg-white text-[#5E5058] hover:border-[#C5A059] hover:text-[#21171D]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Legal Disclaimer Banner */}
      <div className="flex items-start gap-2.5 rounded-2xl border border-[#E6DFD6] bg-[#FAF8F5] px-4 py-3 text-xs leading-relaxed text-[#5E5058] sm:items-center">
        <Scale className="mt-0.5 h-4 w-4 shrink-0 text-[#AD873E] sm:mt-0" />
        <p>
          These guides are educational summaries referencing the <span className="font-semibold text-[#21171D]">Islamic Family Law (Federal Territories) Act 1984 (Act 303)</span> — please verify state-specific rules with your state Islamic religious department or a Syariah lawyer.
        </p>
      </div>

      {/* Curated Resource Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            onClick={() => setActiveArticle(article)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveArticle(article);
              }
            }}
            className="group flex cursor-pointer flex-col justify-between rounded-3xl border border-[#E6DFD6] bg-white p-6 text-left transition-shadow duration-200 hover:border-[#C5A059] hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A153B]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-[#5E5058]">
                <span className="font-semibold text-[#AD873E]">
                  {article.category}
                </span>
                <BookOpen className="h-4 w-4 shrink-0 text-[#C5A059]" />
              </div>

              <h2 className="font-display text-2xl font-bold leading-snug text-[#21171D] group-hover:text-[#4A153B] transition-colors">
                {article.title}
              </h2>

              <p className="text-sm leading-relaxed text-[#5E5058]">
                {article.subtitle}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-[#E6DFD6] pt-4 text-xs">
              <span className="font-medium text-[#5E5058]">
                {article.authority}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-[#4A153B]">
                Read Guide
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Frequently Asked Questions Accordion (IFLA 1984) */}
      <div className="pt-4 space-y-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#AD873E]">
            Quick Reference · IFLA 1984 (Act 303)
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[#4A153B] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#5E5058]">
            Expand any question for a plain-language summary of the relevant section under the Islamic Family Law (Federal Territories) Act 1984.
          </p>
        </div>

        <div className="divide-y divide-[#E6DFD6] overflow-hidden rounded-3xl border border-[#E6DFD6] bg-white">
          {SAKINAH_FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-[#FAF8F5] sm:px-6 sm:py-5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#4A153B]"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] font-semibold tracking-wide text-[#AD873E]">
                      {faq.sectionRef}
                    </p>
                    <h3 className="text-sm font-semibold leading-snug text-[#21171D] sm:text-base">
                      {faq.question}
                    </h3>
                  </div>
                  <ChevronDown
                    className={`mt-1 h-5 w-5 shrink-0 text-[#4A153B] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    className="border-t border-[#E6DFD6]/60 bg-[#FAF8F5]/60 px-5 py-4 text-sm leading-7 text-[#5E5058] sm:px-6"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Article Reading Modal */}
      {activeArticle && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sakinah-article-title"
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#21171D]/60 backdrop-blur-sm sm:items-center sm:p-4"
        >
          <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-[#E6DFD6] bg-white shadow-2xl sm:rounded-3xl">
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[#E6DFD6] bg-[#FAF8F5] px-6 py-4">
              <div>
                <p className="text-xs font-semibold text-[#AD873E]">
                  {activeArticle.category} · {activeArticle.authority}
                </p>
                <h2
                  id="sakinah-article-title"
                  className="font-display mt-1 text-2xl font-bold text-[#4A153B] sm:text-3xl"
                >
                  {activeArticle.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                aria-label="Close article"
                className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-[#5E5058] hover:bg-white hover:text-[#21171D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto p-6 space-y-5">
              <p className="text-base font-medium leading-relaxed text-[#21171D]">
                {activeArticle.subtitle}
              </p>
              <div className="h-px bg-[#E6DFD6]" />
              <p className="text-sm leading-7 text-[#5E5058]">
                {activeArticle.content}
              </p>

              {activeArticle.id === 'ifl-mas-kahwin' && (
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-semibold text-[#4A153B]">
                    Minimum Mas Kahwin by State (Malaysia)
                  </p>
                  <div className="overflow-x-auto rounded-2xl border border-[#E6DFD6]">
                    <table className="w-full text-left text-xs">
                      <thead className="bg-[#FAF8F5] text-[#5E5058]">
                        <tr className="border-b border-[#E6DFD6]">
                          <th className="px-3.5 py-2.5 font-semibold">State</th>
                          <th className="px-3.5 py-2.5 font-semibold">Single</th>
                          <th className="px-3.5 py-2.5 font-semibold">
                            Divorced / Widowed
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E6DFD6] text-[#21171D]">
                        {STATE_MAS_KAHWIN_RATES.map((row) => (
                          <tr key={row.state}>
                            <td className="px-3.5 py-2 font-medium">
                              {row.state}
                            </td>
                            <td className="px-3.5 py-2 tabular-nums">
                              {row.single !== null
                                ? formatRinggit(row.single)
                                : 'Mutual agreement'}
                            </td>
                            <td className="px-3.5 py-2 tabular-nums">
                              {row.divorcedOrWidowed !== null
                                ? formatRinggit(row.divorcedOrWidowed)
                                : 'Mutual agreement'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p className="text-[11px] leading-relaxed text-[#5E5058]">
                    Note: Federal Territories (KL, Putrajaya, Labuan) updated to RM300 effective 1 Oct 2023 and Pahang updated to RM100 effective 28 Mar 2024. Always confirm the latest rate with your local Pejabat Agama Islam Daerah (PAID) or SPPIM.
                  </p>
                </div>
              )}
            </div>

            <div
              className={`flex shrink-0 flex-wrap items-center gap-3 border-t border-[#E6DFD6] bg-[#FAF8F5] px-6 py-4 ${
                activeArticle.url ? 'justify-between' : 'justify-end'
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="min-h-[44px] rounded-xl border border-[#E6DFD6] bg-white px-4 py-2 text-xs font-semibold text-[#21171D] hover:bg-[#F3EFE9]"
              >
                Close
              </button>
              {activeArticle.url && (
                <a
                  href={activeArticle.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#4A153B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#340D29]"
                >
                  <span>Visit Official Portal ↗</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
