import React, { useState, useEffect } from 'react';
import SearchFilter from './components/SearchFilter';
import ApplicantCard from './components/ApplicantCard';
import ApplicantModal from './components/ApplicantModal';
import ApplicantForm from './components/ApplicantForm';

const SKILLS_LIST = [
  "React", "JavaScript", "Node.js", "MongoDB", 
  "Tailwind CSS", "Express", "Python", "Git", "REST API"
];

const STATUS_LIST = ["Pending", "Reviewed", "Accepted", "Rejected"];

const App = () => {
  const [applicants, setApplicants] = useState([]);
  const [filteredApplicants, setFilteredApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedApplicant, setSelectedApplicant] = useState(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    const savedApplicants = localStorage.getItem('talentFlow_applicants');
    if (savedApplicants) {
      setApplicants(JSON.parse(savedApplicants));
      setLoading(false);
    } else {
      fetchApplicants();
    }
  }, []);

  useEffect(() => {
    if (applicants.length > 0) {
      localStorage.setItem('talentFlow_applicants', JSON.stringify(applicants));
    }
    filterData();
  }, [searchTerm, statusFilter, applicants]);

  const fetchApplicants = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://dummyjson.com/users');
      if (!response.ok) throw new Error('Failed to fetch applicants');
      const data = await response.json();

      const mappedApplicants = data.users.map(user => {
        // Generate 2-4 random skills
        const randomSkillsCount = Math.floor(Math.random() * 3) + 2;
        const shuffledSkills = [...SKILLS_LIST].sort(() => 0.5 - Math.random());
        const skills = shuffledSkills.slice(0, randomSkillsCount);

        // Generate random status
        const status = STATUS_LIST[Math.floor(Math.random() * STATUS_LIST.length)];

        return {
          id: user.id,
          fullName: `${user.firstName} ${user.lastName}`,
          email: user.email,
          phone: user.phone,
          address: `${user.address.address}, ${user.address.city}`,
          company: user.company.name,
          profileImage: user.image,
          skills: skills,
          status: status
        };
      });

      setApplicants(mappedApplicants);
      localStorage.setItem('talentFlow_applicants', JSON.stringify(mappedApplicants));
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const filterData = () => {
    let filtered = applicants.filter(applicant => 
      applicant.fullName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (statusFilter !== 'All') {
      filtered = filtered.filter(applicant => applicant.status === statusFilter);
    }

    setFilteredApplicants(filtered);
  };

  const handleAddApplicant = (newApplicant) => {
    const applicantWithId = {
      ...newApplicant,
      id: Date.now(),
      profileImage: `https://robohash.org/${Math.random()}?set=set4`
    };
    setApplicants([applicantWithId, ...applicants]);
    setIsFormOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent">
              TalentFlow Dashboard
            </h1>
            <p className="text-slate-400 mt-1">Manage and track your candidate applications</p>
          </div>
          <button 
            onClick={() => setIsFormOpen(true)}
            className="px-6 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl font-medium transition-all duration-300 shadow-lg shadow-violet-500/20 hover:shadow-purple-500/30 hover:-translate-y-1 active:scale-95"
          >
            Add New Candidate
          </button>
        </header>

        {/* Controls */}
        <SearchFilter 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        {/* Content */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-400 animate-pulse">Loading applicants...</p>
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-8 text-center">
            <p className="text-red-400">Error: {error}</p>
            <button 
              onClick={fetchApplicants}
              className="mt-4 text-sm underline text-red-400/80 hover:text-red-400"
            >
              Try again
            </button>
          </div>
        ) : filteredApplicants.length === 0 ? (
          <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-20 text-center">
            <div className="text-slate-500 text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold">No applicants found</h3>
            <p className="text-slate-400 mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredApplicants.map((applicant) => (
              <ApplicantCard 
                key={applicant.id} 
                applicant={applicant} 
                onClick={() => setSelectedApplicant(applicant)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      {selectedApplicant && (
        <ApplicantModal 
          applicant={selectedApplicant} 
          onClose={() => setSelectedApplicant(null)}
        />
      )}

      {isFormOpen && (
        <ApplicantForm 
          onClose={() => setIsFormOpen(false)}
          onSubmit={handleAddApplicant}
        />
      )}
    </div>
  );
};

export default App;
