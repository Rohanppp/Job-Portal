import React from 'react';

function FilterBar({
  searchTerm,
  onSearchChange,
  departments,
  locations,
  functions,
  selectedDepartment,
  onDepartmentChange,
  selectedLocation,
  onLocationChange,
  selectedFunction,
  onFunctionChange,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="row justify-content-center g-2">
        <div className="col-md-4">
          <input
            type="text"
            placeholder="Search for Job Title"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            className="form-control"
          />
        </div>
        <div className="col-md-2">
          <select
            value={selectedDepartment}
            onChange={(e) => onDepartmentChange(e.target.value)}
            className="form-select"
          >
            <option value="">All Departments</option>
            {departments.map((dept) => (
              <option key={dept.id} value={dept.id}>
                {dept.title}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <select
            value={selectedLocation}
            onChange={(e) => onLocationChange(e.target.value)}
            className="form-select"
          >
            <option value="">All Locations</option>
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.title}
              </option>
            ))}
          </select>
        </div>
        <div className="col-md-2">
          <select
            value={selectedFunction}
            onChange={(e) => onFunctionChange(e.target.value)}
            className="form-select"
          >
            <option value="">All Functions</option>
            {functions.map((func) => (
              <option key={func.id} value={func.id}>
                {func.title}
              </option>
            ))}
          </select>
        </div>
      </div>
    </form>
  );
}

export default FilterBar;