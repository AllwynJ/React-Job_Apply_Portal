'use client';

import { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { mockJobs } from '@/data/mockJobs';
import { Job } from '@/types/job';
import styles from './page.module.css';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [levelFilter, setLevelFilter] = useState('');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const filteredJobs = useMemo(() => {
    return mockJobs.filter((job: Job) => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           job.company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
      const matchesType = !typeFilter || job.type === typeFilter;
      const matchesLevel = !levelFilter || job.level === levelFilter;

      return matchesSearch && matchesLocation && matchesType && matchesLevel && job.isActive;
    });
  }, [searchTerm, locationFilter, typeFilter, levelFilter]);

  const formatSalary = (job: Job) => {
    if (!job.salary) return 'Salary not disclosed';
    if (!isClient) return 'Loading...';
    return `$${job.salary.min.toLocaleString()} - $${job.salary.max.toLocaleString()}`;
  };

  const formatDate = (dateString: string) => {
    if (!isClient) return 'Loading...';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>Job Portal</h1>
        <p>Find your dream job today</p>
      </header>

      <div className={styles.filters}>
        <div className={styles.searchSection}>
          <input
            type="text"
            placeholder="Search jobs, companies, or skills..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        
        <div className={styles.filterSection}>
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All Locations</option>
            <option value="San Francisco">San Francisco, CA</option>
            <option value="New York">New York, NY</option>
            <option value="Austin">Austin, TX</option>
            <option value="Boston">Boston, MA</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All Types</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Contract">Contract</option>
            <option value="Internship">Internship</option>
          </select>

          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className={styles.filterSelect}
          >
            <option value="">All Levels</option>
            <option value="Entry">Entry Level</option>
            <option value="Mid">Mid Level</option>
            <option value="Senior">Senior Level</option>
            <option value="Executive">Executive</option>
          </select>
        </div>
      </div>

      <main className={styles.main}>
        <div className={styles.resultsHeader}>
          <h2>{filteredJobs.length} Jobs Found</h2>
        </div>

        <div className={styles.jobList}>
          {filteredJobs.map((job: Job) => (
            <div key={job.id} className={styles.jobCard}>
              <div className={styles.jobHeader}>
                <div className={styles.companyInfo}>
                  <div className={styles.companyLogo}>
                    {job.company.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className={styles.jobTitle}>{job.title}</h3>
                    <p className={styles.companyName}>{job.company.name}</p>
                  </div>
                </div>
                <div className={styles.jobMeta}>
                  <span className={styles.salary}>{formatSalary(job)}</span>
                  {job.isRemote && <span className={styles.remote}>Remote</span>}
                </div>
              </div>

              <div className={styles.jobDetails}>
                <div className={styles.jobInfo}>
                  <span className={styles.location}>📍 {job.location}</span>
                  <span className={styles.type}>{job.type}</span>
                  <span className={styles.level}>{job.level}</span>
                </div>
                <p className={styles.jobDescription}>{job.description.substring(0, 150)}...</p>
                
                <div className={styles.skills}>
                  {job.skills.slice(0, 4).map((skill, index) => (
                    <span key={index} className={styles.skill}>{skill}</span>
                  ))}
                  {job.skills.length > 4 && (
                    <span className={styles.skillMore}>+{job.skills.length - 4} more</span>
                  )}
                </div>
              </div>

              <div className={styles.jobFooter}>
                <span className={styles.postedDate}>Posted {formatDate(job.postedDate)}</span>
                <Link href={`/jobs/${job.id}`} className={styles.viewButton}>
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className={styles.noResults}>
            <h3>No jobs found</h3>
            <p>Try adjusting your search criteria or filters.</p>
          </div>
        )}
      </main>
    </div>
  );
}
