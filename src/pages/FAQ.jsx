import React, { useState } from 'react';
import { FAQAssistant } from '../components/faq/FAQAssistant';
import { faqData } from '../data/faq';
import { HelpCircle, ChevronDown, ChevronUp, Search, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';
import { PageHero } from '../components/common/PageHero';

export const FAQ = () => {
  const [openId, setOpenId] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'General', 'Coaching', 'Nutrition', 'Training', 'Community', 'E-Books', 'Tools', 'Support'];

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const term = search.trim().toLowerCase();

  const filteredFaqs = faqData.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(term) ||
      item.answer.toLowerCase().includes(term);
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="w-full bg-[#050505]">
      <PageHero
        eyebrow="Knowledge Repository"
        title="Predefined"
        highlight="FAQ Assistant"
        description="Instant clarity on coaching plan structures, nutrition periodization, video movement audits, and digital e-book masterclasses."
        icon={HelpCircle}
      />

      {/* Main Content: Chat Assistant on Left + Accordion Directory on Right */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Interactive Chat Assistant */}
            <div className="lg:col-span-6">
              <div className="mb-4">
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-1">
                  INTERACTIVE CHAT INTERFACE
                </span>
                <h3 className="text-2xl font-barlow font-bold uppercase text-white">
                  CHAT WITH ASSISTANT
                </h3>
              </div>
              <FAQAssistant />
            </div>

            {/* Structured Accordion Directory */}
            <div className="lg:col-span-6">
              <div className="mb-4">
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-1">
                  PRELOADED KNOWLEDGE BASE
                </span>
                <h3 className="text-2xl font-barlow font-bold uppercase text-white">
                  ALL 12 ESSENTIAL QUESTIONS
                </h3>
              </div>

              {/* Search Bar */}
              <div className="relative mb-4">
                <Search className="w-4 h-4 text-[#A6A6A6] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter questions by keyword..."
                  aria-label="Filter questions by keyword"
                  className="w-full pl-10 pr-4 py-2.5 rounded-md bg-[#0B0B0B] border border-[#292929] text-white text-xs sm:text-sm focus:outline-none focus:border-[#C5C7CA]"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 scrollbar-none">
                {categories.map((cat) => (
<button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={selectedCategory === cat}
                  className={`shrink-0 px-3 py-1 rounded-md text-[11px] font-barlow font-bold uppercase tracking-wider border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50924] ${
                    selectedCategory === cat
                      ? 'bg-[#E50924] border-[#E50924] text-white'
                      : 'bg-[#171717] border-[#292929] text-[#C5C7CA] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
                ))}
              </div>

              {/* Accordion List */}
              <div className="space-y-3">
                {filteredFaqs.map((faq) => {
                  const isOpen = openId === faq.id;
                  return (
                    <div
                      key={faq.id}
                      className="rounded bg-[#171717] border border-[#292929] overflow-hidden transition-colors"
                    >
                      <button
                        id={`faq-question-${faq.id}`}
                        type="button"
                        onClick={() => toggleAccordion(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${faq.id}`}
                        className="w-full p-4 text-left flex items-center justify-between gap-3 text-sm font-barlow font-bold uppercase text-white hover:text-[#E50924] transition-colors"
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-xs text-[#E50924] font-semibold">{faq.id}.</span>
                          <span>{faq.question}</span>
                        </span>
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-[#E50924] shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-[#A6A6A6] shrink-0" />
                        )}
                      </button>

                      {isOpen && (
                        <div
                          id={`faq-answer-${faq.id}`}
                          role="region"
                          aria-labelledby={`faq-question-${faq.id}`}
                          className="p-4 pt-0 text-xs sm:text-sm text-[#C5C7CA] font-inter leading-relaxed border-t border-[#292929]/50 animate-fadeIn mt-2"
                        >
                          <p className="mb-3">{faq.answer}</p>
                          {faq.action && (
                            <Link
                              to={faq.action.path}
                              className="inline-flex items-center gap-1.5 text-xs font-barlow font-bold uppercase text-[#E50924] hover:underline"
                            >
                              <span>{faq.action.label}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}

                {filteredFaqs.length === 0 && (
                  <div className="p-6 rounded bg-[#171717] border border-[#292929] text-center text-xs text-[#A6A6A6]">
                    No questions found matching "{search}". You can ask our team directly via our Contact page.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Still need help CTA */}
      <section className="py-16 bg-[#080808] text-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-2">
            Still Have an Unanswered Question?
          </h3>
          <p className="text-sm text-[#A6A6A6] mb-6">
            Our coaching team is available to assist you with onboarding questions.
          </p>
          <Button to="/contact" variant="primary" icon={ArrowRight}>
            Contact Support & Coaching
          </Button>
        </div>
      </section>
    </div>
  );
};
