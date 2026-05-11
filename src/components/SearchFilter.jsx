import React from 'react';

const SearchFilter = ({ searchTerm, setSearchTerm, statusFilter, setStatusFilter }) => {
  const statuses = ['All', 'Pending', 'Reviewed', 'Accepted', 'Rejected'];

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      {/* Search Bar */}
      <div className="relative flex-1 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-500 group-focus-within:text-violet-400 transition-colors">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
        </div>
        <input
          type="text"
          placeholder="Search by candidate name..."
          className="w-full bg-slate-900/50 backdrop-blur-sm border border-white/10 text-slate-200 pl-11 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all duration-300 placeholder:text-slate-600"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Filter Dropdown */}
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-slate-400 whitespace-nowrap">Filter Status:</label>
        <div className="relative group">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="appearance-none bg-slate-900/50 backdrop-blur-sm border border-white/10 text-slate-200 pl-4 pr-10 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/50 transition-all duration-300 cursor-pointer min-w-[150px]"
          >
            {statuses.map(status => (
              <option key={status} value={status} className="bg-slate-900">{status}</option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500 group-hover:text-violet-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchFilter;
