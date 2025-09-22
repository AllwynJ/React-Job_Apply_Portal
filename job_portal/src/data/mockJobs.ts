import { Job, Company } from '@/types/job';

export const mockCompanies: Company[] = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    logo: '/companies/techcorp.png',
    description: 'Leading technology company specializing in cloud solutions and enterprise software.',
    website: 'https://techcorp.com',
    industry: 'Technology',
    size: '1000-5000 employees',
    location: 'San Francisco, CA'
  },
  {
    id: '2',
    name: 'DataFlow Analytics',
    logo: '/companies/dataflow.png',
    description: 'Data science and analytics company helping businesses make data-driven decisions.',
    website: 'https://dataflow.com',
    industry: 'Data & Analytics',
    size: '500-1000 employees',
    location: 'New York, NY'
  },
  {
    id: '3',
    name: 'StartupXYZ',
    logo: '/companies/startupxyz.png',
    description: 'Fast-growing fintech startup revolutionizing digital payments.',
    website: 'https://startupxyz.com',
    industry: 'Financial Technology',
    size: '50-200 employees',
    location: 'Austin, TX'
  },
  {
    id: '4',
    name: 'Global Consulting Group',
    logo: '/companies/gcg.png',
    description: 'International consulting firm providing strategic business solutions.',
    website: 'https://gcg.com',
    industry: 'Consulting',
    size: '10000+ employees',
    location: 'Boston, MA'
  }
];

export const mockJobs: Job[] = [
  {
    id: '1',
    title: 'Senior Frontend Developer',
    company: mockCompanies[0],
    location: 'San Francisco, CA',
    type: 'Full-time',
    level: 'Senior',
    salary: {
      min: 120000,
      max: 180000,
      currency: 'USD'
    },
    description: 'We are looking for a skilled Senior Frontend Developer to join our dynamic team. You will be responsible for developing user-facing features using modern JavaScript frameworks and ensuring excellent user experience across our web applications.',
    requirements: [
      '5+ years of experience in frontend development',
      'Expert knowledge of React, TypeScript, and Next.js',
      'Experience with CSS-in-JS libraries and responsive design',
      'Familiarity with testing frameworks (Jest, Cypress)',
      'Strong understanding of web performance optimization',
      'Experience with Git and agile development practices'
    ],
    responsibilities: [
      'Develop and maintain responsive web applications',
      'Collaborate with designers and backend developers',
      'Optimize applications for maximum speed and scalability',
      'Write clean, maintainable, and well-documented code',
      'Participate in code reviews and technical discussions',
      'Mentor junior developers and contribute to team knowledge sharing'
    ],
    benefits: [
      'Competitive salary and equity package',
      'Comprehensive health insurance',
      'Flexible working hours and remote work options',
      'Professional development budget',
      'Generous PTO and parental leave',
      'Modern office space with free meals'
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'CSS', 'JavaScript', 'Git', 'Testing'],
    postedDate: '2024-01-15',
    applicationDeadline: '2024-02-15',
    isRemote: true,
    isActive: true
  },
  {
    id: '2',
    title: 'Data Scientist',
    company: mockCompanies[1],
    location: 'New York, NY',
    type: 'Full-time',
    level: 'Mid',
    salary: {
      min: 90000,
      max: 130000,
      currency: 'USD'
    },
    description: 'Join our data science team to help extract insights from large datasets and build predictive models that drive business decisions. You will work with cutting-edge tools and technologies in a collaborative environment.',
    requirements: [
      '3+ years of experience in data science or analytics',
      'Strong proficiency in Python and SQL',
      'Experience with machine learning libraries (scikit-learn, pandas, numpy)',
      'Knowledge of statistical analysis and hypothesis testing',
      'Experience with data visualization tools (Matplotlib, Seaborn, Plotly)',
      'Familiarity with cloud platforms (AWS, GCP, or Azure)'
    ],
    responsibilities: [
      'Analyze large datasets to identify trends and patterns',
      'Build and deploy machine learning models',
      'Create data visualizations and reports for stakeholders',
      'Collaborate with cross-functional teams to solve business problems',
      'Maintain and improve existing data pipelines',
      'Present findings to technical and non-technical audiences'
    ],
    benefits: [
      'Competitive salary with performance bonuses',
      'Health, dental, and vision insurance',
      'Flexible work arrangements',
      'Learning and development opportunities',
      'Conference attendance budget',
      'Stock options'
    ],
    skills: ['Python', 'SQL', 'Machine Learning', 'Statistics', 'Data Visualization', 'AWS'],
    postedDate: '2024-01-20',
    applicationDeadline: '2024-02-20',
    isRemote: false,
    isActive: true
  },
  {
    id: '3',
    title: 'Full Stack Engineer',
    company: mockCompanies[2],
    location: 'Austin, TX',
    type: 'Full-time',
    level: 'Mid',
    salary: {
      min: 85000,
      max: 120000,
      currency: 'USD'
    },
    description: 'We\'re seeking a versatile Full Stack Engineer to help build our fintech platform from the ground up. You\'ll work on both frontend and backend systems, contributing to all aspects of our product development.',
    requirements: [
      '3+ years of full stack development experience',
      'Proficiency in React and Node.js',
      'Experience with databases (PostgreSQL, MongoDB)',
      'Knowledge of RESTful API design and development',
      'Familiarity with cloud services and DevOps practices',
      'Understanding of security best practices in fintech'
    ],
    responsibilities: [
      'Develop frontend interfaces and backend APIs',
      'Design and implement database schemas',
      'Ensure application security and compliance',
      'Participate in architecture decisions',
      'Write comprehensive tests and documentation',
      'Collaborate with product and design teams'
    ],
    benefits: [
      'Competitive startup equity package',
      'Health insurance and wellness benefits',
      'Flexible PTO policy',
      'Remote work flexibility',
      'Learning stipend',
      'Team outings and company events'
    ],
    skills: ['React', 'Node.js', 'PostgreSQL', 'REST APIs', 'JavaScript', 'TypeScript'],
    postedDate: '2024-01-18',
    applicationDeadline: '2024-02-18',
    isRemote: true,
    isActive: true
  },
  {
    id: '4',
    title: 'Business Analyst',
    company: mockCompanies[3],
    location: 'Boston, MA',
    type: 'Full-time',
    level: 'Entry',
    salary: {
      min: 60000,
      max: 80000,
      currency: 'USD'
    },
    description: 'Entry-level position for a motivated Business Analyst to join our consulting team. You\'ll work with clients to analyze business processes, identify improvement opportunities, and support digital transformation initiatives.',
    requirements: [
      'Bachelor\'s degree in Business, Economics, or related field',
      '0-2 years of experience in business analysis or consulting',
      'Strong analytical and problem-solving skills',
      'Proficiency in Excel and PowerPoint',
      'Excellent communication and presentation skills',
      'Willingness to travel for client engagements'
    ],
    responsibilities: [
      'Gather and analyze business requirements',
      'Create process documentation and workflows',
      'Support client meetings and workshops',
      'Prepare presentations and reports',
      'Assist in project management activities',
      'Contribute to team knowledge sharing sessions'
    ],
    benefits: [
      'Comprehensive training program',
      'Health and wellness benefits',
      'Professional development opportunities',
      'Travel opportunities',
      'Mentorship program',
      'Performance-based bonuses'
    ],
    skills: ['Business Analysis', 'Excel', 'PowerPoint', 'Process Mapping', 'Communication'],
    postedDate: '2024-01-22',
    applicationDeadline: '2024-02-22',
    isRemote: false,
    isActive: true
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    company: mockCompanies[0],
    location: 'San Francisco, CA',
    type: 'Full-time',
    level: 'Senior',
    salary: {
      min: 130000,
      max: 170000,
      currency: 'USD'
    },
    description: 'We\'re looking for an experienced DevOps Engineer to help scale our infrastructure and improve our deployment processes. You\'ll work with cutting-edge cloud technologies and automation tools.',
    requirements: [
      '5+ years of DevOps or infrastructure experience',
      'Expert knowledge of AWS or GCP',
      'Experience with containerization (Docker, Kubernetes)',
      'Proficiency in infrastructure as code (Terraform, CloudFormation)',
      'Strong scripting skills (Python, Bash)',
      'Experience with CI/CD pipelines and monitoring tools'
    ],
    responsibilities: [
      'Design and maintain cloud infrastructure',
      'Implement and improve CI/CD pipelines',
      'Monitor system performance and reliability',
      'Automate deployment and scaling processes',
      'Ensure security and compliance standards',
      'Troubleshoot and resolve infrastructure issues'
    ],
    benefits: [
      'Top-tier compensation package',
      'Comprehensive health benefits',
      'Flexible remote work policy',
      'Professional certification support',
      'Unlimited PTO',
      'Stock options and bonuses'
    ],
    skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform', 'Python', 'CI/CD', 'Monitoring'],
    postedDate: '2024-01-25',
    isRemote: true,
    isActive: true
  },
  {
    id: '6',
    title: 'Product Manager',
    company: mockCompanies[1],
    location: 'New York, NY',
    type: 'Full-time',
    level: 'Mid',
    salary: {
      min: 110000,
      max: 140000,
      currency: 'USD'
    },
    description: 'Join our product team to drive the development of innovative data analytics products. You\'ll work closely with engineering, design, and business teams to deliver products that solve real customer problems.',
    requirements: [
      '3+ years of product management experience',
      'Experience with data products or B2B SaaS',
      'Strong analytical and strategic thinking skills',
      'Excellent communication and leadership abilities',
      'Familiarity with agile development methodologies',
      'Technical background or ability to work closely with engineers'
    ],
    responsibilities: [
      'Define product strategy and roadmap',
      'Gather and prioritize customer requirements',
      'Work with engineering teams to deliver features',
      'Analyze product metrics and user feedback',
      'Coordinate product launches and go-to-market strategies',
      'Communicate product vision to stakeholders'
    ],
    benefits: [
      'Competitive salary and equity',
      'Comprehensive benefits package',
      'Professional development budget',
      'Flexible working arrangements',
      'Product management training',
      'Team building activities'
    ],
    skills: ['Product Management', 'Strategy', 'Analytics', 'Agile', 'Communication', 'Leadership'],
    postedDate: '2024-01-12',
    applicationDeadline: '2024-02-12',
    isRemote: false,
    isActive: true
  }
];