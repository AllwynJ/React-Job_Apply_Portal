'use client';

import { useState } from 'react';
import { Job } from '@/types/job';
import FileUpload from '@/components/FileUpload';
import styles from './application-form.module.css';

interface ApplicationFormProps {
  job: Job;
  onSubmit: (applicationData: any) => void;
  onCancel: () => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  linkedIn: string;
  portfolio: string;
  coverLetter: string;
  resume: File | null;
  yearsExperience: string;
  currentSalary: string;
  expectedSalary: string;
  noticePeriod: string;
  additionalInfo: string;
}

interface FormErrors {
  [key: string]: string;
}

export default function ApplicationForm({ job, onSubmit, onCancel }: ApplicationFormProps) {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    linkedIn: '',
    portfolio: '',
    coverLetter: '',
    resume: null,
    yearsExperience: '',
    currentSalary: '',
    expectedSalary: '',
    noticePeriod: '',
    additionalInfo: ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Required field validation
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.address.trim()) newErrors.address = 'Address is required';
    if (!formData.resume) newErrors.resume = 'Resume is required';

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (formData.email && !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Phone validation (basic)
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (formData.phone && !phoneRegex.test(formData.phone.replace(/[\s\-\(\)]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    // LinkedIn URL validation (if provided)
    if (formData.linkedIn && !formData.linkedIn.includes('linkedin.com')) {
      newErrors.linkedIn = 'Please enter a valid LinkedIn profile URL';
    }

    // Portfolio URL validation (if provided)
    if (formData.portfolio && !formData.portfolio.startsWith('http')) {
      newErrors.portfolio = 'Please enter a valid portfolio URL (starting with http/https)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileSelect = (file: File | null) => {
    setFormData(prev => ({ ...prev, resume: file }));
    if (errors.resume) {
      setErrors(prev => ({ ...prev, resume: '' }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const applicationData = {
        ...formData,
        jobId: job.id,
        appliedDate: new Date().toISOString(),
        status: 'pending'
      };

      onSubmit(applicationData);
    } catch (error) {
      console.error('Error submitting application:', error);
      // Handle error (show toast notification, etc.)
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={styles.formContainer}>
      <div className={styles.formHeader}>
        <h2>Apply for {job.title}</h2>
        <p className={styles.companyName}>at {job.company.name}</p>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.section}>
          <h3>Personal Information</h3>
          
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="firstName">
                First Name <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                className={errors.firstName ? styles.error : ''}
              />
              {errors.firstName && <span className={styles.errorText}>{errors.firstName}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="lastName">
                Last Name <span className={styles.required}>*</span>
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleInputChange}
                className={errors.lastName ? styles.error : ''}
              />
              {errors.lastName && <span className={styles.errorText}>{errors.lastName}</span>}
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="email">
                Email Address <span className={styles.required}>*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className={errors.email ? styles.error : ''}
              />
              {errors.email && <span className={styles.errorText}>{errors.email}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="phone">
                Phone Number <span className={styles.required}>*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className={errors.phone ? styles.error : ''}
              />
              {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="address">
              Address <span className={styles.required}>*</span>
            </label>
            <textarea
              id="address"
              name="address"
              rows={3}
              value={formData.address}
              onChange={handleInputChange}
              className={errors.address ? styles.error : ''}
              placeholder="Street address, city, state, country"
            />
            {errors.address && <span className={styles.errorText}>{errors.address}</span>}
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="linkedIn">LinkedIn Profile</label>
              <input
                type="url"
                id="linkedIn"
                name="linkedIn"
                value={formData.linkedIn}
                onChange={handleInputChange}
                className={errors.linkedIn ? styles.error : ''}
                placeholder="https://linkedin.com/in/your-profile"
              />
              {errors.linkedIn && <span className={styles.errorText}>{errors.linkedIn}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="portfolio">Portfolio/Website</label>
              <input
                type="url"
                id="portfolio"
                name="portfolio"
                value={formData.portfolio}
                onChange={handleInputChange}
                className={errors.portfolio ? styles.error : ''}
                placeholder="https://your-portfolio.com"
              />
              {errors.portfolio && <span className={styles.errorText}>{errors.portfolio}</span>}
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Professional Information</h3>
          
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="yearsExperience">Years of Experience</label>
              <select
                id="yearsExperience"
                name="yearsExperience"
                value={formData.yearsExperience}
                onChange={handleInputChange}
              >
                <option value="">Select experience level</option>
                <option value="0-1">0-1 years</option>
                <option value="2-3">2-3 years</option>
                <option value="4-5">4-5 years</option>
                <option value="6-8">6-8 years</option>
                <option value="9-12">9-12 years</option>
                <option value="13+">13+ years</option>
              </select>
            </div>

            <div className={styles.field}>
              <label htmlFor="noticePeriod">Notice Period</label>
              <select
                id="noticePeriod"
                name="noticePeriod"
                value={formData.noticePeriod}
                onChange={handleInputChange}
              >
                <option value="">Select notice period</option>
                <option value="immediate">Immediate</option>
                <option value="1-week">1 week</option>
                <option value="2-weeks">2 weeks</option>
                <option value="1-month">1 month</option>
                <option value="2-months">2 months</option>
                <option value="3-months">3 months</option>
              </select>
            </div>
          </div>

          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="currentSalary">Current Salary (Optional)</label>
              <input
                type="text"
                id="currentSalary"
                name="currentSalary"
                value={formData.currentSalary}
                onChange={handleInputChange}
                placeholder="e.g., $80,000"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="expectedSalary">Expected Salary (Optional)</label>
              <input
                type="text"
                id="expectedSalary"
                name="expectedSalary"
                value={formData.expectedSalary}
                onChange={handleInputChange}
                placeholder="e.g., $90,000"
              />
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h3>Cover Letter</h3>
          <div className={styles.field}>
            <label htmlFor="coverLetter">
              Why are you interested in this position?
            </label>
            <textarea
              id="coverLetter"
              name="coverLetter"
              rows={5}
              value={formData.coverLetter}
              onChange={handleInputChange}
              placeholder="Tell us why you're the perfect fit for this role..."
              maxLength={1000}
            />
            <div className={styles.charCount}>
              {formData.coverLetter.length}/1000 characters
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <FileUpload
            onFileSelect={handleFileSelect}
            accept=".pdf,.doc,.docx"
            maxSize={5}
          />
          {errors.resume && <span className={styles.errorText}>{errors.resume}</span>}
        </div>

        <div className={styles.section}>
          <h3>Additional Information</h3>
          <div className={styles.field}>
            <label htmlFor="additionalInfo">
              Anything else you'd like to share?
            </label>
            <textarea
              id="additionalInfo"
              name="additionalInfo"
              rows={3}
              value={formData.additionalInfo}
              onChange={handleInputChange}
              placeholder="Additional achievements, certifications, or relevant information..."
              maxLength={500}
            />
            <div className={styles.charCount}>
              {formData.additionalInfo.length}/500 characters
            </div>
          </div>
        </div>

        <div className={styles.formActions}>
          <button
            type="button"
            onClick={onCancel}
            className={styles.cancelButton}
            disabled={isSubmitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className={styles.submitButton}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>
      </form>
    </div>
  );
}