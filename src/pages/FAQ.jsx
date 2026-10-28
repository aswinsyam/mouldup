import React, { useState } from 'react';
import { SectionHeading } from '../components/common/SectionHeading';
import { FAQAssistant } from '../components/faq/FAQAssistant';
import { faqData } from '../data/faq';
import { HelpCircle, ChevronDown, ChevronUp, Search, MessageSquare, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/common/Button';

export const FAQ = () => {
  const [openId, setOpenId] = useState(null);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'General', 'Coaching', 'Nutrition', 'Training', 'Community', 'E-Books', 'Tools', 'Support'];

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const filteredFaqs = faqData.filter((item) => {
    const matchesSearch =
      item.question.toLowerCase().includes(search.toLowerCase()) ||
      item.answer.toLowerCase().includes(search.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="w-full bg-[#050505]">
      {/* Header Hero */}
      <section className="py-16 sm:py-24 bg-[#080808] border-b border-[#292929] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#E50924]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-[#111111] border border-[#292929] mb-4">
            <HelpCircle className="w-4 h-4 text-[#E50924]" />
            <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
              KNOWLEDGE REPOSITORY
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-barlow font-extrabold uppercase tracking-tight text-white mb-4">
            PREDEFINED <span className="text-[#E50924]">FAQ ASSISTANT</span>
          </h1>

          <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#A6A6A6] font-inter leading-relaxed">
            Instant clarity on coaching plan structures, nutrition periodization, video movement audits, and digital e-book masterclasses.
          </p>
        </div>
      </section>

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
                  className="w-full pl-10 pr-4 py-2.5 rounded bg-[#0B0B0B] border border-[#292929] text-white text-xs sm:text-sm focus:outline-none focus:border-[#C5C7CA]"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`shrink-0 px-3 py-1 rounded text-[11px] font-barlow font-bold uppercase tracking-wider border ${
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
                        onClick={() => toggleAccordion(faq.id)}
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
                        <div className="p-4 pt-0 text-xs sm:text-sm text-[#C5C7CA] font-inter leading-relaxed border-t border-[#292929]/50 animate-fadeIn mt-2">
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
