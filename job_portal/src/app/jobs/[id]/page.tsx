'use client';

import { useState, use, useEffect } from 'react';
import Link from 'next/link';
import { mockJobs } from '@/data/mockJobs';
import { Job } from '@/types/job';
import ApplicationForm from '@/components/ApplicationForm';
import styles from './job-detail.module.css';

interface JobDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function JobDetailPage({ params }: JobDetailPageProps) {
  const [showApplicationForm, setShowApplicationForm] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const resolvedParams = use(params);
  const job = mockJobs.find((j: Job) => j.id === resolvedParams.id);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!job) {
    return (
      <div className={styles.container}>
        <div className={styles.notFound}>
          <h1>Job Not Found</h1>
          <p>The job you're looking for doesn't exist or has been removed.</p>
          <Link href="/" className={styles.backButton}>
            ← Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const formatSalary = (job: Job) => {
    if (!job.salary) return 'Salary not disclosed';
    if (!isClient) return 'Loading...';
    return `$${job.salary.min.toLocaleString()} - $${job.salary.max.toLocaleString()} ${job.salary.currency}`;
  };

  const handleApplicationSubmit = (applicationData: any) => {
    // Here you would typically send the data to your backend API
    console.log('Application submitted:', applicationData);
    alert('Application submitted successfully! We will contact you soon.');
    setShowApplicationForm(false);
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
      <div className={styles.header}>
        <Link href="/" className={styles.backLink}>
          ← Back to Jobs
        </Link>
        
        <div className={styles.jobHeader}>
          <div className={styles.jobInfo}>
            <div className={styles.companyLogo}>
              {job.company.name.charAt(0)}
            </div>
            <div>
              <h1 className={styles.jobTitle}>{job.title}</h1>
              <h2 className={styles.companyName}>{job.company.name}</h2>
              <div className={styles.jobMeta}>
                <span className={styles.location}>📍 {job.location}</span>
                <span className={styles.type}>{job.type}</span>
                <span className={styles.level}>{job.level}</span>
                {job.isRemote && <span className={styles.remote}>Remote</span>}
              </div>
            </div>
          </div>
          
          <div className={styles.jobActions}>
            <div className={styles.salary}>{formatSalary(job)}</div>
            <button 
              className={styles.applyButton}
              onClick={() => setShowApplicationForm(true)}
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.mainContent}>
          <section className={styles.section}>
            <h3>Job Description</h3>
            <p className={styles.description}>{job.description}</p>
          </section>

          <section className={styles.section}>
            <h3>Responsibilities</h3>
            <ul className={styles.list}>
              {job.responsibilities.map((responsibility, index) => (
                <li key={index}>{responsibility}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h3>Requirements</h3>
            <ul className={styles.list}>
              {job.requirements.map((requirement, index) => (
                <li key={index}>{requirement}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h3>Benefits</h3>
            <ul className={styles.list}>
              {job.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </section>

          <section className={styles.section}>
            <h3>Required Skills</h3>
            <div className={styles.skills}>
              {job.skills.map((skill, index) => (
                <span key={index} className={styles.skill}>{skill}</span>
              ))}
            </div>
          </section>
        </div>

        <div className={styles.sidebar}>
          <div className={styles.companyCard}>
            <h3>About {job.company.name}</h3>
            <p className={styles.companyDescription}>{job.company.description}</p>
            <div className={styles.companyDetails}>
              <div className={styles.companyDetail}>
                <strong>Industry:</strong> {job.company.industry}
              </div>
              <div className={styles.companyDetail}>
                <strong>Company Size:</strong> {job.company.size}
              </div>
              <div className={styles.companyDetail}>
                <strong>Location:</strong> {job.company.location}
              </div>
              {job.company.website && (
                <div className={styles.companyDetail}>
                  <strong>Website:</strong> 
                  <a href={job.company.website} target="_blank" rel="noopener noreferrer">
                    {job.company.website}
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className={styles.jobMetaCard}>
            <h3>Job Information</h3>
            <div className={styles.jobMetaDetails}>
              <div className={styles.metaItem}>
                <strong>Posted:</strong> {formatDate(job.postedDate)}
              </div>
              {job.applicationDeadline && (
                <div className={styles.metaItem}>
                  <strong>Deadline:</strong> {formatDate(job.applicationDeadline)}
                </div>
              )}
              <div className={styles.metaItem}>
                <strong>Job Type:</strong> {job.type}
              </div>
              <div className={styles.metaItem}>
                <strong>Experience Level:</strong> {job.level}
              </div>
              <div className={styles.metaItem}>
                <strong>Work Model:</strong> {job.isRemote ? 'Remote' : 'On-site'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showApplicationForm && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <div className={styles.modalHeader}>
              <button 
                className={styles.closeButton}
                onClick={() => setShowApplicationForm(false)}
              >
                ×
              </button>
            </div>
            <div className={styles.modalBody}>
              <ApplicationForm
                job={job}
                onSubmit={handleApplicationSubmit}
                onCancel={() => setShowApplicationForm(false)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}