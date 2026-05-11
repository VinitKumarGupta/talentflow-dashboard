import React, { useEffect, useRef } from 'react';

const ApplicantCard = ({ applicant, onClick }) => {
  const cardRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) observer.unobserve(cardRef.current);
    };
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Accepted': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'Rejected': return 'bg-rose-500/10 text-rose-400 border-rose-500/20';
      case 'Reviewed': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'Pending': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  return (
    <div 
      ref={cardRef}
      onClick={onClick}
      className="reveal group relative bg-slate-900/40 backdrop-blur-sm border border-white/10 rounded-2xl p-5 hover:border-violet-500/50 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-violet-500/10 hover:scale-[1.02]"
    >
      {/* Profile & Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="relative">
          <div className="absolute -inset-1 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur"></div>
          <img 
            src={applicant.profileImage} 
            alt={applicant.fullName}
            className="relative w-14 h-14 rounded-full border-2 border-slate-800 bg-slate-800 object-cover"
          />
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(applicant.status)}`}>
          {applicant.status}
        </span>
      </div>

      {/* Info */}
      <div className="space-y-1 mb-4">
        <h3 className="font-bold text-slate-100 group-hover:text-violet-400 transition-colors truncate">
          {applicant.fullName}
        </h3>
        <p className="text-sm text-slate-400 truncate flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
          {applicant.company}
        </p>
        <p className="text-xs text-slate-500 truncate flex items-center gap-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          {applicant.email}
        </p>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mt-auto">
        {applicant.skills.slice(0, 3).map((skill, idx) => (
          <span 
            key={idx} 
            className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-400 rounded-md border border-slate-700/50"
          >
            {skill}
          </span>
        ))}
        {applicant.skills.length > 3 && (
          <span className="text-[10px] px-2 py-0.5 bg-slate-800 text-slate-500 rounded-md">
            +{applicant.skills.length - 3}
          </span>
        )}
      </div>
    </div>
  );
};

export default ApplicantCard;
