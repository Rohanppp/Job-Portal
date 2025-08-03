import React from 'react';

function AppliedFiltersDisplay({
  searchTerm,
  selectedDepartment,
  selectedLocation,
  selectedFunction,
  onClearSearch,
  onClearDepartment,
  onClearLocation,
  onClearFunction,
  onClearAll,
}) {
  const hasActiveFilters = 
    searchTerm || 
    selectedDepartment || 
    selectedLocation || 
    selectedFunction;

  if (!hasActiveFilters) {
    return null; // Don't render if no filters are applied
  }

  return (
    <div className="d-flex align-items-center flex-wrap justify-content-start mb-3" style={{ minHeight: 40 }}>
      {searchTerm && (
        <span className="badge rounded-pill bg-secondary me-2 mb-2">
          Search: {searchTerm}
          <button type="button" className="btn-close btn-close-white btn-sm ms-2" aria-label="Close" onClick={onClearSearch} style={{ fontSize: '0.7em', marginLeft: 8 }}></button>
        </span>
      )}
      {selectedDepartment && (
        <span className="badge rounded-pill bg-primary me-2 mb-2">
          Department: {selectedDepartment}
          <button type="button" className="btn-close btn-close-white btn-sm ms-2" aria-label="Close" onClick={onClearDepartment} style={{ fontSize: '0.7em', marginLeft: 8 }}></button>
        </span>
      )}
      {selectedLocation && (
        <span className="badge rounded-pill bg-info text-dark me-2 mb-2">
          Location: {selectedLocation}
          <button type="button" className="btn-close btn-close-white btn-sm ms-2" aria-label="Close" onClick={onClearLocation} style={{ fontSize: '0.7em', marginLeft: 8 }}></button>
        </span>
      )}
      {selectedFunction && (
        <span className="badge rounded-pill bg-success me-2 mb-2">
          Function: {selectedFunction}
          <button type="button" className="btn-close btn-close-white btn-sm ms-2" aria-label="Close" onClick={onClearFunction} style={{ fontSize: '0.7em', marginLeft: 8 }}></button>
        </span>
      )}
      <span className="ms-auto">
        <button onClick={onClearAll} className="btn btn-link btn-sm text-decoration-none">
          Clear All
        </button>
      </span>
    </div>
  );
}

export default AppliedFiltersDisplay;