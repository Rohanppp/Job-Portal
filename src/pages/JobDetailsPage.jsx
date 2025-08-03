import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function JobDetailsPage() {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [otherJobsInDepartment, setOtherJobsInDepartment] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const jobDetailUrl = `https://teknorix.jobsoid.com/api/v1/jobs/${id}`;
        const response = await fetch(jobDetailUrl);

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        setJob(data);

        const allJobsUrl = `https://teknorix.jobsoid.com/api/v1/jobs`;
        const allJobsResponse = await fetch(allJobsUrl);

        if (!allJobsResponse.ok) {
          throw new Error(`HTTP error! status: ${allJobsResponse.status}`);
        }

        const allJobsData = await allJobsResponse.json();

        if (data.department) {
          const relatedJobs = allJobsData.filter(
            (otherJob) =>
              otherJob.department &&
              otherJob.department.id === data.department.id &&
              String(otherJob.id) !== id
          );
          setOtherJobsInDepartment(relatedJobs);
        } else {
          setOtherJobsInDepartment([]);
        }

      } catch (e) {
        console.error("Error fetching job details:", e);
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJobDetails();
  }, [id]);

  if (isLoading) {
    return <div className="text-info text-center py-5">Loading job details...</div>;
  }

  if (error) {
    return <div className="text-danger text-center py-5">Error fetching job details: {error}</div>;
  }

  if (!job) {
    return <div className="text-center py-5">Job not found.</div>;
  }

  // Social Share URLs
  const shareUrl = job.hostedUrl;
  const shareTitle = encodeURIComponent(job.title);
  const shareDescription = encodeURIComponent(job.description.replace(/<[^>]*>/g, '').substring(0, 150) + '...'); // Remove HTML tags and truncate

  const facebookShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`;
  const twitterShareUrl = `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`;
  const linkedinShareUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${shareUrl}&title=${shareTitle}&summary=${shareDescription}&source=${window.location.hostname}`;

  return (
    <div className="container py-4">
      <h1 className="my-4 text-center">{job.title}</h1>
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <h3 className="card-title">Job Overview</h3>
          <p className="card-text"><strong>Department:</strong> {job.department ? job.department.title : 'N/A'}</p>
          <p className="card-text"><strong>Location:</strong> {job.location ? job.location.title : 'N/A'}</p>
          <p className="card-text"><strong>Type:</strong> {job.type || 'N/A'}</p>
          <p className="card-text"><strong>Experience:</strong> {job.experience || 'N/A'}</p>

          <h3 className="mt-4 mb-3">Job Description:</h3>
          <div dangerouslySetInnerHTML={{ __html: job.description }} />

          {job.applyUrl && (
            <div className="text-center my-3">
              <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-lg">
                Apply Now
              </a>
            </div>
          )}

          <h3 className="mt-5 mb-3">Share this Job:</h3>
          <div className="d-flex justify-content-center mb-4">
            <a href={facebookShareUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary btn-sm me-2">
              Facebook
            </a>
            <a href={twitterShareUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary btn-sm me-2">
              Twitter
            </a>
            <a href={linkedinShareUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-secondary btn-sm">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      <div className="card shadow-sm mb-4">
        <div className="card-header bg-light">
          <h3 className="mb-0">Other Job Openings in {job.department ? job.department.title : 'this Department'}:</h3>
        </div>
        {otherJobsInDepartment.length === 0 ? (
          <div className="card-body text-center text-muted">
            No other job openings found in this department.
          </div>
        ) : (
          <ul className="list-group list-group-flush">
            {otherJobsInDepartment.map(otherJob => (
              <li key={otherJob.id} className="list-group-item">
                <Link to={`/jobs/${otherJob.id}`} className="text-decoration-none">
                  <h5>{otherJob.title}</h5>
                  <p className="text-muted mb-0">{otherJob.location ? otherJob.location.title : 'N/A'}</p>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default JobDetailsPage;