import React from 'react';
import ATSChecker from '../ATS/ATSChecker';
import KeywordMatcher from '../ATS/KeywordMatcher';

export default function AtsTab({
  data,
  design,
  pageCount = 1,
  jobDescription = '',
  setJobDescription,
  jdMatchStats,
  onJdMatchUpdate
}) {
  return (
    <div className="space-y-5 pb-20">
      <ATSChecker
        data={data}
        design={design}
        pageCount={pageCount}
        jdMatchStats={jdMatchStats}
      />

      <KeywordMatcher
        data={data}
        jobDescription={jobDescription}
        setJobDescription={setJobDescription}
        onMatchUpdate={onJdMatchUpdate}
      />
    </div>
  );
}
