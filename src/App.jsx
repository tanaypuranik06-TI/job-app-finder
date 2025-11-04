

import { useState } from 'react';
import './App.css';

const jobsData = [
  // C++ Jobs
  {
    id: 1,
    title: 'C++ Developer',
    company: 'CodeForge',
    description: 'Develop high-performance applications in C++.',
    requirements: ['C++', 'OOP', 'Algorithms'],
    details: 'CodeForge specializes in system software. Salary: $95k/year. Location: Remote.'
  },
  {
    id: 2,
    title: 'Game Engine Programmer',
    company: 'PixelPlay',
    description: 'Work on game engines using C++.',
    requirements: ['C++', 'Game Development', 'DSA'],
    details: 'PixelPlay is a gaming company. Salary: $110k/year. Location: Onsite.'
  },
  {
    id: 3,
    title: 'Embedded Systems Engineer',
    company: 'EmbedTech',
    description: 'Develop firmware for embedded devices.',
    requirements: ['C++', 'C', 'Microcontrollers'],
    details: 'EmbedTech builds IoT solutions. Salary: $100k/year. Location: Hybrid.'
  },
  {
    id: 4,
    title: 'Quantitative Analyst',
    company: 'FinQuant',
    description: 'Build financial models using C++.',
    requirements: ['C++', 'Finance', 'Math'],
    details: 'FinQuant is a finance tech firm. Salary: $120k/year. Location: Remote.'
  },
  {
    id: 5,
    title: 'Robotics Software Engineer',
    company: 'RoboWorks',
    description: 'Develop robotics software in C++.',
    requirements: ['C++', 'Robotics', 'DSA'],
    details: 'RoboWorks creates automation solutions. Salary: $105k/year. Location: Hybrid.'
  },
  // C Jobs
  {
    id: 6,
    title: 'C Developer',
    company: 'SysCore',
    description: 'Develop system-level software in C.',
    requirements: ['C', 'Linux', 'Data Structures'],
    details: 'SysCore is a systems company. Salary: $90k/year. Location: Remote.'
  },
  {
    id: 7,
    title: 'Firmware Engineer',
    company: 'ChipMakers',
    description: 'Write firmware for microchips.',
    requirements: ['C', 'Microcontrollers', 'Assembly'],
    details: 'ChipMakers builds hardware. Salary: $95k/year. Location: Onsite.'
  },
  {
    id: 8,
    title: 'Network Programmer',
    company: 'NetTech',
    description: 'Develop network protocols in C.',
    requirements: ['C', 'Networking', 'Sockets'],
    details: 'NetTech is a networking company. Salary: $100k/year. Location: Hybrid.'
  },
  {
    id: 9,
    title: 'Kernel Developer',
    company: 'KernelWorks',
    description: 'Work on OS kernels using C.',
    requirements: ['C', 'Operating Systems', 'DSA'],
    details: 'KernelWorks builds OS solutions. Salary: $115k/year. Location: Remote.'
  },
  {
    id: 10,
    title: 'IoT Engineer',
    company: 'IoTify',
    description: 'Develop IoT firmware in C.',
    requirements: ['C', 'IoT', 'Sensors'],
    details: 'IoTify is an IoT startup. Salary: $92k/year. Location: Hybrid.'
  },
  // C# Jobs
  {
    id: 11,
    title: 'C# Developer',
    company: 'AppDevCo',
    description: 'Build enterprise apps in C#.',
    requirements: ['C#', '.NET', 'SQL'],
    details: 'AppDevCo is a software company. Salary: $100k/year. Location: Remote.'
  },
  {
    id: 12,
    title: 'Unity Game Developer',
    company: 'UnityPlay',
    description: 'Develop games in Unity using C#.',
    requirements: ['C#', 'Unity', 'Game Development'],
    details: 'UnityPlay is a gaming studio. Salary: $105k/year. Location: Onsite.'
  },
  {
    id: 13,
    title: 'Backend API Engineer',
    company: 'ApiWorks',
    description: 'Build backend APIs in C#.',
    requirements: ['C#', 'ASP.NET', 'REST'],
    details: 'ApiWorks builds APIs. Salary: $98k/year. Location: Hybrid.'
  },
  {
    id: 14,
    title: 'Desktop App Developer',
    company: 'DeskSoft',
    description: 'Create desktop apps in C#.',
    requirements: ['C#', 'WPF', 'UI'],
    details: 'DeskSoft builds desktop solutions. Salary: $102k/year. Location: Remote.'
  },
  {
    id: 15,
    title: 'Cloud Solutions Engineer',
    company: 'CloudSharp',
    description: 'Develop cloud solutions in C#.',
    requirements: ['C#', 'Azure', 'Cloud'],
    details: 'CloudSharp is a cloud company. Salary: $110k/year. Location: Hybrid.'
  },
  // Photoshop Jobs
  {
    id: 16,
    title: 'Photoshop Designer',
    company: 'DesignPro',
    description: 'Create graphics using Photoshop.',
    requirements: ['Photoshop', 'Creativity', 'Design'],
    details: 'DesignPro is a design agency. Salary: $70k/year. Location: Remote.'
  },
  {
    id: 17,
    title: 'Photo Editor',
    company: 'EditWorks',
    description: 'Edit photos professionally.',
    requirements: ['Photoshop', 'Editing', 'Retouching'],
    details: 'EditWorks is a photo studio. Salary: $68k/year. Location: Onsite.'
  },
  {
    id: 18,
    title: 'Brand Designer',
    company: 'Brandify',
    description: 'Design brand assets in Photoshop.',
    requirements: ['Photoshop', 'Branding', 'Illustrator'],
    details: 'Brandify is a branding firm. Salary: $75k/year. Location: Hybrid.'
  },
  {
    id: 19,
    title: 'UI Designer',
    company: 'UIDesigns',
    description: 'Design UI elements in Photoshop.',
    requirements: ['Photoshop', 'UI', 'Web Design'],
    details: 'UIDesigns is a UI/UX agency. Salary: $72k/year. Location: Remote.'
  },
  {
    id: 20,
    title: 'Marketing Designer',
    company: 'MarketMakers',
    description: 'Create marketing materials in Photoshop.',
    requirements: ['Photoshop', 'Marketing', 'Creativity'],
    details: 'MarketMakers is a marketing firm. Salary: $74k/year. Location: Hybrid.'
  },
  // Go Jobs
  {
    id: 21,
    title: 'Go Developer',
    company: 'GoTech',
    description: 'Develop backend services in Go.',
    requirements: ['Go', 'Microservices', 'API'],
    details: 'GoTech is a backend company. Salary: $105k/year. Location: Remote.'
  },
  {
    id: 22,
    title: 'Cloud Engineer',
    company: 'CloudGo',
    description: 'Build cloud infrastructure using Go.',
    requirements: ['Go', 'Cloud', 'AWS'],
    details: 'CloudGo is a cloud startup. Salary: $110k/year. Location: Hybrid.'
  },
  {
    id: 23,
    title: 'DevOps Specialist',
    company: 'OpsGo',
    description: 'Automate deployments with Go.',
    requirements: ['Go', 'DevOps', 'CI/CD'],
    details: 'OpsGo is a DevOps company. Salary: $108k/year. Location: Remote.'
  },
  {
    id: 24,
    title: 'API Engineer',
    company: 'ApiGo',
    description: 'Build APIs in Go.',
    requirements: ['Go', 'API', 'REST'],
    details: 'ApiGo builds APIs. Salary: $104k/year. Location: Onsite.'
  },
  {
    id: 25,
    title: 'Go Systems Engineer',
    company: 'SysGo',
    description: 'Develop system tools in Go.',
    requirements: ['Go', 'Systems', 'Linux'],
    details: 'SysGo is a systems company. Salary: $107k/year. Location: Hybrid.'
  },
  // Ruby Jobs
  {
    id: 26,
    title: 'Ruby Developer',
    company: 'RubyWorks',
    description: 'Develop web apps in Ruby.',
    requirements: ['Ruby', 'Rails', 'Web Development'],
    details: 'RubyWorks is a web agency. Salary: $98k/year. Location: Remote.'
  },
  {
    id: 27,
    title: 'Backend Engineer',
    company: 'BackRuby',
    description: 'Build backend systems in Ruby.',
    requirements: ['Ruby', 'Backend', 'API'],
    details: 'BackRuby is a backend company. Salary: $102k/year. Location: Hybrid.'
  },
  {
    id: 28,
    title: 'Full Stack Ruby Developer',
    company: 'StackRuby',
    description: 'Work on full stack Ruby projects.',
    requirements: ['Ruby', 'Rails', 'JavaScript'],
    details: 'StackRuby is a full stack agency. Salary: $105k/year. Location: Remote.'
  },
  {
    id: 29,
    title: 'Ruby Automation Engineer',
    company: 'AutoRuby',
    description: 'Automate tasks using Ruby.',
    requirements: ['Ruby', 'Automation', 'Scripting'],
    details: 'AutoRuby is an automation firm. Salary: $100k/year. Location: Onsite.'
  },
  {
    id: 30,
    title: 'Ruby QA Tester',
    company: 'QARuby',
    description: 'Test Ruby applications.',
    requirements: ['Ruby', 'Testing', 'QA'],
    details: 'QARuby is a QA company. Salary: $97k/year. Location: Hybrid.'
  },
  // React Jobs
  {
    id: 31,
    title: 'React Developer',
    company: 'Reactify',
    description: 'Build web apps using React.',
    requirements: ['React', 'JavaScript', 'Web Development'],
    details: 'Reactify is a web agency. Salary: $100k/year. Location: Remote.'
  },
  {
    id: 32,
    title: 'React Native Engineer',
    company: 'MobileReact',
    description: 'Develop mobile apps with React Native.',
    requirements: ['React Native', 'React', 'Mobile'],
    details: 'MobileReact builds mobile solutions. Salary: $105k/year. Location: Hybrid.'
  },
  {
    id: 33,
    title: 'React UI Designer',
    company: 'UIDevs',
    description: 'Design UI for React apps.',
    requirements: ['React', 'UI', 'CSS'],
    details: 'UIDevs is a UI/UX agency. Salary: $98k/year. Location: Remote.'
  },
  {
    id: 34,
    title: 'React Frontend Engineer',
    company: 'FrontReact',
    description: 'Develop frontend features in React.',
    requirements: ['React', 'Frontend', 'JavaScript'],
    details: 'FrontReact is a frontend company. Salary: $102k/year. Location: Onsite.'
  },
  {
    id: 35,
    title: 'React Web Developer',
    company: 'WebReact',
    description: 'Build websites using React.',
    requirements: ['React', 'Web Development', 'HTML'],
    details: 'WebReact is a web development firm. Salary: $99k/year. Location: Hybrid.'
  },
  // Swift Jobs
  {
    id: 36,
    title: 'Swift iOS Developer',
    company: 'iOSWorks',
    description: 'Develop iOS apps in Swift.',
    requirements: ['Swift', 'iOS', 'Mobile'],
    details: 'iOSWorks is a mobile agency. Salary: $110k/year. Location: Remote.'
  },
  {
    id: 37,
    title: 'Swift Backend Engineer',
    company: 'SwiftBack',
    description: 'Build backend services in Swift.',
    requirements: ['Swift', 'Backend', 'API'],
    details: 'SwiftBack is a backend company. Salary: $108k/year. Location: Hybrid.'
  },
  {
    id: 38,
    title: 'Swift UI Designer',
    company: 'SwiftUIX',
    description: 'Design UI for Swift apps.',
    requirements: ['Swift', 'UI', 'Design'],
    details: 'SwiftUIX is a design agency. Salary: $105k/year. Location: Remote.'
  },
  {
    id: 39,
    title: 'Swift Automation Engineer',
    company: 'AutoSwift',
    description: 'Automate tasks using Swift.',
    requirements: ['Swift', 'Automation', 'Scripting'],
    details: 'AutoSwift is an automation firm. Salary: $104k/year. Location: Onsite.'
  },
  {
    id: 40,
    title: 'Swift QA Tester',
    company: 'QASwift',
    description: 'Test Swift applications.',
    requirements: ['Swift', 'Testing', 'QA'],
    details: 'QASwift is a QA company. Salary: $102k/year. Location: Hybrid.'
  },
  // DSA Jobs
  {
    id: 41,
    title: 'DSA Instructor',
    company: 'AlgoAcademy',
    description: 'Teach data structures and algorithms.',
    requirements: ['DSA', 'Teaching', 'Algorithms'],
    details: 'AlgoAcademy is an edtech company. Salary: $80k/year. Location: Remote.'
  },
  {
    id: 42,
    title: 'Algorithm Engineer',
    company: 'AlgoWorks',
    description: 'Develop algorithms for software.',
    requirements: ['DSA', 'Algorithms', 'Programming'],
    details: 'AlgoWorks is a software company. Salary: $110k/year. Location: Hybrid.'
  },
  {
    id: 43,
    title: 'Competitive Programmer',
    company: 'CompeteTech',
    description: 'Solve programming challenges.',
    requirements: ['DSA', 'Programming', 'C++'],
    details: 'CompeteTech is a coding platform. Salary: $95k/year. Location: Remote.'
  },
  {
    id: 44,
    title: 'Software Engineer (DSA)',
    company: 'SoftDSA',
    description: 'Develop software with strong DSA skills.',
    requirements: ['DSA', 'Software Engineering', 'Java'],
    details: 'SoftDSA is a tech company. Salary: $105k/year. Location: Onsite.'
  },
  {
    id: 45,
    title: 'DSA Content Creator',
    company: 'LearnDSA',
    description: 'Create DSA learning content.',
    requirements: ['DSA', 'Content Creation', 'Teaching'],
    details: 'LearnDSA is an edtech firm. Salary: $85k/year. Location: Hybrid.'
  },
  // Data Security Jobs
  {
    id: 46,
    title: 'Data Security Analyst',
    company: 'SecureData',
    description: 'Analyze and secure data systems.',
    requirements: ['Data Security', 'Security', 'Networking'],
    details: 'SecureData is a security firm. Salary: $115k/year. Location: Remote.'
  },
  {
    id: 47,
    title: 'Data Privacy Engineer',
    company: 'PrivacyTech',
    description: 'Implement data privacy solutions.',
    requirements: ['Data Security', 'Privacy', 'Compliance'],
    details: 'PrivacyTech is a privacy company. Salary: $120k/year. Location: Hybrid.'
  },
  {
    id: 48,
    title: 'Security Software Developer',
    company: 'SecuSoft',
    description: 'Develop security software.',
    requirements: ['Data Security', 'Software', 'C++'],
    details: 'SecuSoft is a software security firm. Salary: $110k/year. Location: Remote.'
  },
  {
    id: 49,
    title: 'Network Security Engineer',
    company: 'NetSecure',
    description: 'Secure network infrastructure.',
    requirements: ['Data Security', 'Networking', 'Linux'],
    details: 'NetSecure is a networking company. Salary: $112k/year. Location: Onsite.'
  },
  {
    id: 50,
    title: 'Data Security Consultant',
    company: 'ConsultSec',
    description: 'Consult on data security projects.',
    requirements: ['Data Security', 'Consulting', 'Risk'],
    details: 'ConsultSec is a consulting firm. Salary: $118k/year. Location: Hybrid.'
  },
  // Web Development Jobs
  {
    id: 51,
    title: 'Web Developer',
    company: 'WebWorks',
    description: 'Build and maintain websites.',
    requirements: ['Web Development', 'HTML', 'CSS'],
    details: 'WebWorks is a web agency. Salary: $90k/year. Location: Remote.'
  },
  {
    id: 52,
    title: 'Full Stack Web Developer',
    company: 'StackWeb',
    description: 'Work on full stack web projects.',
    requirements: ['Web Development', 'JavaScript', 'Node.js'],
    details: 'StackWeb is a full stack agency. Salary: $105k/year. Location: Hybrid.'
  },
  {
    id: 53,
    title: 'Web Designer',
    company: 'DesignWeb',
    description: 'Design websites and web apps.',
    requirements: ['Web Development', 'Design', 'UI'],
    details: 'DesignWeb is a design agency. Salary: $88k/year. Location: Remote.'
  },
  {
    id: 54,
    title: 'Frontend Web Developer',
    company: 'FrontWeb',
    description: 'Develop frontend features for websites.',
    requirements: ['Web Development', 'Frontend', 'React'],
    details: 'FrontWeb is a frontend company. Salary: $95k/year. Location: Onsite.'
  },
  {
    id: 55,
    title: 'Backend Web Developer',
    company: 'BackWeb',
    description: 'Build backend for web apps.',
    requirements: ['Web Development', 'Backend', 'API'],
    details: 'BackWeb is a backend company. Salary: $100k/year. Location: Hybrid.'
  },
  // Game Development Jobs
  {
    id: 56,
    title: 'Game Developer',
    company: 'GameForge',
    description: 'Develop games using Unity and Unreal Engine.',
    requirements: ['Game Development', 'Unity', 'Unreal Engine', 'C#', 'C++'],
    details: 'GameForge is a game studio. Salary: $110k/year. Location: Remote.'
  },
  {
    id: 57,
    title: 'Gameplay Programmer',
    company: 'PlayTech',
    description: 'Implement gameplay mechanics for video games.',
    requirements: ['Game Development', 'C++', 'DSA'],
    details: 'PlayTech creates AAA games. Salary: $115k/year. Location: Onsite.'
  },
  {
    id: 58,
    title: 'Game Designer',
    company: 'DesignPlay',
    description: 'Design levels and game systems.',
    requirements: ['Game Development', 'Game Design', 'Creativity'],
    details: 'DesignPlay is a creative game company. Salary: $95k/year. Location: Hybrid.'
  },
  {
    id: 59,
    title: 'Mobile Game Developer',
    company: 'AppGames',
    description: 'Create mobile games for iOS and Android.',
    requirements: ['Game Development', 'Mobile', 'Unity', 'Swift', 'Kotlin'],
    details: 'AppGames is a mobile game studio. Salary: $100k/year. Location: Remote.'
  },
  {
    id: 60,
    title: 'Game QA Tester',
    company: 'TestPlay',
    description: 'Test and debug video games before release.',
    requirements: ['Game Development', 'Testing', 'QA'],
    details: 'TestPlay is a game QA company. Salary: $85k/year. Location: Hybrid.'
  },
  // Python Jobs
  {
    id: 61,
    title: 'Python Developer',
    company: 'PyTech',
    description: 'Develop backend services and automation scripts using Python.',
    requirements: ['Python', 'Backend', 'APIs'],
    details: 'PyTech specializes in backend and automation. Salary: $100k/year. Location: Remote.'
  },
  {
    id: 62,
    title: 'Data Scientist (Python)',
    company: 'DataWiz',
    description: 'Analyze data and build ML models with Python.',
    requirements: ['Python', 'Machine Learning', 'Pandas', 'NumPy'],
    details: 'DataWiz is a data science company. Salary: $120k/year. Location: Hybrid.'
  },
  {
    id: 63,
    title: 'Django Web Developer',
    company: 'WebPy',
    description: 'Build web applications using Django and Python.',
    requirements: ['Python', 'Django', 'Web Development'],
    details: 'WebPy is a web development agency. Salary: $105k/year. Location: Remote.'
  },
  {
    id: 64,
    title: 'Python Automation Engineer',
    company: 'AutoPy',
    description: 'Automate business processes using Python scripts.',
    requirements: ['Python', 'Automation', 'Scripting'],
    details: 'AutoPy is an automation firm. Salary: $98k/year. Location: Onsite.'
  },
  {
    id: 65,
    title: 'AI/ML Engineer (Python)',
    company: 'AIMinds',
    description: 'Develop AI and ML solutions using Python.',
    requirements: ['Python', 'AI', 'Deep Learning', 'TensorFlow'],
    details: 'AIMinds is an AI research company. Salary: $130k/year. Location: Hybrid.'
  },
    // Python Jobs
  {
    id: 61,
    title: 'Python Developer',
    company: 'PyTech',
    description: 'Develop backend services and automation scripts using Python.',
    requirements: ['Python', 'Backend', 'APIs'],
    details: 'PyTech specializes in backend and automation. Salary: $100k/year. Location: Remote.'
  },
  {
    id: 62,
    title: 'Data Scientist (Python)',
    company: 'DataWiz',
    description: 'Analyze data and build ML models with Python.',
    requirements: ['Python', 'Machine Learning', 'Pandas', 'NumPy'],
    details: 'DataWiz is a data science company. Salary: $120k/year. Location: Hybrid.'
  },
  {
    id: 63,
    title: 'Django Web Developer',
    company: 'WebPy',
    description: 'Build web applications using Django and Python.',
    requirements: ['Python', 'Django', 'Web Development'],
    details: 'WebPy is a web development agency. Salary: $105k/year. Location: Remote.'
  },
  {
    id: 64,
    title: 'Python Automation Engineer',
    company: 'AutoPy',
    description: 'Automate business processes using Python scripts.',
    requirements: ['Python', 'Automation', 'Scripting'],
    details: 'AutoPy is an automation firm. Salary: $98k/year. Location: Onsite.'
  },
  {
    id: 65,
    title: 'AI/ML Engineer (Python)',
    company: 'AIMinds',
    description: 'Develop AI and ML solutions using Python.',
    requirements: ['Python', 'AI', 'Deep Learning', 'TensorFlow'],
    details: 'AIMinds is an AI research company. Salary: $130k/year. Location: Hybrid.'
  },

];


function App() {
  const [portfolio, setPortfolio] = useState('');
  const [showDetails, setShowDetails] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  // Simple portfolio matching: show jobs if any requirement matches portfolio text
  const matchedJobs = jobsData.filter(job =>
    portfolio && job.requirements.some(req => portfolio.toLowerCase().includes(req.toLowerCase()))
  );

  const handlePortfolioChange = (e) => {
    setPortfolio(e.target.value);
  };

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedJob(null);
  };

  return (
    <>
      <div className="background-blur" />
      <div className="linkedin-app">
        <nav className="navbar">
          <div className="navbar-logo">JobFinder</div>
          <div className="navbar-search">
            <input type="text" placeholder="Search jobs, companies..." />
          </div>
          <div className="navbar-profile">
            <span className="profile-avatar">👤</span>
          </div>
        </nav>
        <div className="main-layout">
          <aside className="sidebar">
            <div className="profile-card">
              <div className="jobfinder-title">JOB Finder</div>
              <h2>Your Portfolio</h2>
              <textarea
                value={portfolio}
                onChange={handlePortfolioChange}
                placeholder="Enter your skills, experience, or paste your resume..."
                rows={8}
              />
              <div className="privacy-laws">
                <h3>Privacy & Protection Laws</h3>
                <ul>
                  <li>Your personal data is securely stored and never shared with third parties without consent.</li>
                  <li>All job applications are confidential and only visible to the companies you apply to.</li>
                  <li>Job Finder complies with GDPR, CCPA, and other global privacy regulations.</li>
                  <li>You can request data deletion or export at any time from your account settings.</li>
                  <li>We use encryption and security best practices to protect your information.</li>
                  <li>Job Finder will never sell your data or use it for advertising without your permission.</li>
                </ul>
              </div>
            </div>
          </aside>
          <main className="feed">
            <div className="main-job-title">JOB</div>
            <h2>Jobs Matching Your Portfolio</h2>
            {portfolio ? (
              matchedJobs.length ? (
                <ul className="job-list">
                  {matchedJobs.map(job => (
                    <li key={job.id} className="job-item">
                      <div className="job-header">
                        <span className="job-title">{job.title}</span>
                        <span className="job-company">@ {job.company}</span>
                      </div>
                      <p>{job.description}</p>
                      <button onClick={() => handleApply(job)}>Apply</button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No jobs match your portfolio yet. Try adding more skills!</p>
              )
            ) : (
              <p>Enter your portfolio to see matching jobs.</p>
            )}
          </main>
        </div>
        {showDetails && selectedJob && (
          <div className="modal">
            <div className="modal-content">
              <h2>{selectedJob.title} @ {selectedJob.company}</h2>
              <p><strong>Description:</strong> {selectedJob.description}</p>
              <p><strong>Requirements:</strong> {selectedJob.requirements.join(', ')}</p>
              <p><strong>Details:</strong> {selectedJob.details}</p>
              <button onClick={handleCloseDetails}>Close</button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
