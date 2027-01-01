import React from 'react';
import { StudentOfferPromo } from './StudentOfferPromo';

export const StudentOfferTeaser = () => {
  return (
    <section className="py-10 sm:py-12 bg-[#0B0B0B] border-b border-[#292929]">
      <div className="page-shell">
        <StudentOfferPromo variant="compact" />
      </div>
    </section>
  );
};

export default StudentOfferTeaser;
