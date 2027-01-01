import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { transformationsData } from '../data/transformations';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { TransformationCard } from '../components/transformations/TransformationCard';
import { StudentOfferPromo } from '../components/student/StudentOfferPromo';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export const TransformationDetails = () => {
  const { id } = useParams();
  const client = transformationsData.find((item) => item.id === id);

  if (!client) {
    return <Navigate to="/transformations" replace />;
  }

  const relatedStories = transformationsData.filter((item) => item.id !== id).slice(0, 2);

  return (
    <div className="w-full bg-[#050505]">
      {/* Top Breadcrumb Header */}
      <section className="py-8 bg-[#080808] border-b border-[#292929]">
        <div className="page-shell flex items-center justify-between">
          <Link
            to="/transformations"
            className="inline-flex items-center gap-2 text-xs font-barlow font-bold uppercase tracking-wider text-[#A6A6A6] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#E50924]" />
            <span>Back to All Transformations</span>
          </Link>

          <Badge variant="red">{client.category}</Badge>
        </div>
      </section>

      {/* Main Case Study Hero */}
      <section className="py-16 bg-[#0B0B0B] border-b border-[#292929]">
        <div className="page-shell">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Visual Transformation Images */}
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-2 gap-3 p-3 rounded bg-[#111111] border border-[#292929]">
                {/* Before */}
                <div className="relative aspect-[3/4] rounded overflow-hidden bg-[#0E0E0E]">
                  <img
                    src={client.beforeImage}
                    alt={`${client.name} Before`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 px-3 py-1 rounded bg-black/85 backdrop-blur-sm text-xs font-barlow font-bold uppercase text-white">
                    Week 1 Baseline
                  </div>
                </div>

                {/* After */}
                <div className="relative aspect-[3/4] rounded overflow-hidden bg-[#0E0E0E] ring-1 ring-[#E50924]">
                  <img
                    src={client.afterImage}
                    alt={`${client.name} After`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded bg-[#E50924] text-xs font-barlow font-bold uppercase text-white shadow-lg">
                    {client.duration} Result
                  </div>
                </div>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded bg-[#111111] border border-[#292929] text-center">
                {Object.entries(client.stats).map(([key, val], idx) => (
                  <div key={idx}>
                    <span className="block text-lg font-barlow font-extrabold text-white">
                      {val}
                    </span>
                    <span className="text-[10px] font-barlow font-bold uppercase text-[#A6A6A6]">
                      {key.replace(/([A-Z])/g, ' $1')}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Narrative & Case Study Profile */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E50924]"></span>
                <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924]">
                  VERIFIED CASE STUDY • {client.duration}
                </span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-barlow font-extrabold uppercase tracking-tight text-white mb-2">
                {client.name}
              </h1>
              <p className="text-sm font-semibold text-[#C5C7CA] mb-6">
                {client.profession} • Enrolled in {client.planUsed}
              </p>

              {/* Blockquote */}
              <blockquote className="p-4 rounded bg-[#111111] border-l-2 border-[#E50924] text-sm text-[#E5E2E1] italic leading-relaxed mb-6 font-inter">
                "{client.quote}"
              </blockquote>

              <div className="space-y-4 text-sm text-[#A6A6A6] font-inter leading-relaxed mb-8">
                <h4 className="text-base font-barlow font-bold uppercase text-white tracking-wide">
                  The Transformation Journey
                </h4>
                <p className="whitespace-pre-line">{client.story}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button to="/coaching" variant="primary" icon={ArrowRight}>
                  Enroll in Similar Coaching Plan
                </Button>
                <Button to="/bmi-calculator" variant="secondary">
                  Check Your BMI Baseline
                </Button>
              </div>

              <div className="mt-6">
                <StudentOfferPromo variant="compact" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars Roadmap Blueprint */}
      {client.pillars && (
        <section className="py-20 bg-[#111111] border-b border-[#292929]">
          <div className="page-shell">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-barlow font-bold uppercase tracking-widest text-[#E50924] block mb-2">
                ROADMAP BLUEPRINT
              </span>
              <h2 className="text-3xl sm:text-4xl font-barlow font-bold uppercase text-white mb-4">
                {client.name.toUpperCase()} — {client.duration.toUpperCase()} PROTOCOL ARCHITECTURE
              </h2>
              <p className="text-sm text-[#A6A6A6] font-inter">
                Here is the exact 3-pillar breakdown executed under Arjun Sivan’s direct guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {client.pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded bg-[#171717] border border-[#292929] relative flex flex-col justify-between"
                >
                  <div>
                    <span className="text-2xl font-barlow font-extrabold text-[#E50924] block mb-2">
                      PILLAR 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-barlow font-bold uppercase text-white mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-xs text-[#A6A6A6] font-inter leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Related Transformation Stories */}
      {relatedStories.length > 0 && (
        <section className="py-20 bg-[#080808] border-b border-[#292929]">
          <div className="page-shell">
            <h3 className="text-2xl font-barlow font-bold uppercase text-white mb-8">
              Explore More Verified Transformations
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedStories.map((item) => (
                <TransformationCard key={item.id} item={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
