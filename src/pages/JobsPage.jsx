import React, { useState, useEffect, useMemo } from 'react';
import FilterBar from '../components/FilterBar';
import AppliedFiltersDisplay from '../components/AppliedFiltersDisplay';
import { useNavigate } from 'react-router-dom';

function JobsPage() {
  const navigate = useNavigate(); // Initialize the navigate function
  const [allJobs, setAllJobs] = useState([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [errorJobs, setErrorJobs] = useState(null);

  // Initialize filter states from localStorage or default to empty string
  const [searchTerm, setSearchTerm] = useState(() => localStorage.getItem('jobSearchTerm') || '');
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  const [selectedDepartment, setSelectedDepartment] = useState(() => localStorage.getItem('selectedDepartment') || '');
  const [selectedLocation, setSelectedLocation] = useState(() => localStorage.getItem('selectedLocation') || '');
  const [selectedFunction, setSelectedFunction] = useState(() => localStorage.getItem('selectedFunction') || '');

  const [departments, setDepartments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [functions, setFunctions] = useState([]);

  // Save filter states to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('jobSearchTerm', searchTerm);
  }, [searchTerm]);

  useEffect(() => {
    localStorage.setItem('selectedDepartment', selectedDepartment);
  }, [selectedDepartment]);

  useEffect(() => {
    localStorage.setItem('selectedLocation', selectedLocation);
  }, [selectedLocation]);

  useEffect(() => {
    localStorage.setItem('selectedFunction', selectedFunction);
  }, [selectedFunction]);


  const handleClearSearch = () => setSearchTerm('');
  const handleClearDepartment = () => setSelectedDepartment('');
  const handleClearLocation = () => setSelectedLocation('');
  const handleClearFunction = () => setSelectedFunction('');

  const handleClearAllFilters = () => {
    setSearchTerm('');
    setSelectedDepartment('');
    setSelectedLocation('');
    setSelectedFunction('');
    // Clearing localStorage here for Clear All functionality
    localStorage.removeItem('jobSearchTerm');
    localStorage.removeItem('selectedDepartment');
    localStorage.removeItem('selectedLocation');
    localStorage.removeItem('selectedFunction');
  };

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500);

    return () => {
      clearTimeout(handler);
    };
  }, [searchTerm]);

  useEffect(() => {
    const fetchAllJobs = async () => {
      try {
        setIsLoadingJobs(true);
        setErrorJobs(null);

        const url = `https://teknorix.jobsoid.com/api/v1/jobs`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setAllJobs(data);

        const uniqueDepartments = [];
        const uniqueLocations = [];
        const uniqueFunctions = [];

        const departmentIds = new Set();
        const locationIds = new Set();
        const functionIds = new Set();

        data.forEach(job => {
          if (job.department && !departmentIds.has(job.department.id)) {
            uniqueDepartments.push(job.department);
            departmentIds.add(job.department.id);
          }
          if (job.location && !locationIds.has(job.location.id)) {
            uniqueLocations.push(job.location);
            locationIds.add(job.location.id);
          }
          if (job.function && !functionIds.has(job.function.id)) {
            uniqueFunctions.push(job.function);
            functionIds.add(job.function.id);
          }
        });

        setDepartments(uniqueDepartments);
        setLocations(uniqueLocations);
        setFunctions(uniqueFunctions);

      } catch (e) {
        console.error("Error fetching data:", e);
        setErrorJobs(e.message);
        setAllJobs([]);
        setDepartments([]);
        setLocations([]);
        setFunctions([]);
      } finally {
        setIsLoadingJobs(false);
      }
    };

    fetchAllJobs();

  }, []);

  const filteredJobs = useMemo(() => {
    let currentJobs = allJobs;

    if (debouncedSearchTerm) {
      currentJobs = currentJobs.filter(job =>
        job.title.toLowerCase().includes(debouncedSearchTerm.toLowerCase())
      );
    }

    if (selectedDepartment) {
      currentJobs = currentJobs.filter(job =>
        job.department && String(job.department.id) === selectedDepartment
      );
    }

    if (selectedLocation) {
      currentJobs = currentJobs.filter(job =>
        job.location && String(job.location.id) === selectedLocation
      );
    }

    if (selectedFunction) {
      currentJobs = currentJobs.filter(job =>
        job.function && String(job.function.id) === selectedFunction
      );
    }

    return currentJobs;
  }, [allJobs, debouncedSearchTerm, selectedDepartment, selectedLocation, selectedFunction]);

  const groupedJobs = useMemo(() => {
    const groups = {};
    filteredJobs.forEach(job => {
      const departmentName = job.department ? job.department.title : 'Uncategorized';
      if (!groups[departmentName]) {
        groups[departmentName] = [];
      }
      groups[departmentName].push(job);
    });
    return groups;
  }, [filteredJobs]);

  if (isLoadingJobs) {
    return <div className="text-info text-center py-5">Loading job data and filters...</div>;
  }

  if (errorJobs) {
    return <div className="text-danger text-center py-5">Error fetching jobs: {errorJobs}</div>;
  }

  return (
    <div className="mt-4">
      <h1 className="text-center my-4">Active Job Openings</h1>
      <FilterBar 
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        departments={departments}
        locations={locations}
        functions={functions}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        selectedLocation={selectedLocation}
        onLocationChange={setSelectedLocation}
        selectedFunction={selectedFunction}
        onFunctionChange={setSelectedFunction}
      />
      <AppliedFiltersDisplay
        searchTerm={searchTerm}
        selectedDepartment={departments.find(d => String(d.id) === selectedDepartment)?.title || ""}
        selectedLocation={locations.find(l => String(l.id) === selectedLocation)?.title || ""}
        selectedFunction={functions.find(f => String(f.id) === selectedFunction)?.title || ""}
        onClearSearch={handleClearSearch}
        onClearDepartment={handleClearDepartment}
        onClearLocation={handleClearLocation}
        onClearFunction={handleClearFunction}
        onClearAll={handleClearAllFilters}
      />
      {Object.keys(groupedJobs).length === 0 ? (
        <p className="text-center mt-4">No job openings found matching your criteria.</p>
      ) : (
        <div className="mt-4">
          {Object.entries(groupedJobs).map(([departmentName, jobsInDepartment]) => (
            <div key={departmentName} className="card mb-4">
              <div className="card-header bg-primary text-white">
                <h2 className="mb-0">{departmentName}</h2>
              </div>
              <ul className="list-group list-group-flush">
                {jobsInDepartment.map(job => (
                  <li key={job.id} className="list-group-item d-flex justify-content-between align-items-center">
                    <div>
                      <h5 className="mb-1">{job.title}</h5>
                      <p className="mb-1 text-muted">{job.location.title}</p>
                    </div>
                    <div>
                      <button 
                        onClick={() => navigate(`/jobs/${job.id}`)}
                        className="btn btn-outline-primary btn-sm me-2"
                      >
                        View Details
                      </button>
                      <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-success">
                        Apply
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobsPage;