export const metadata = {
    title: 'Work Experience',
    description: 'My professional journey, internships, and research experience.',
  }
  
  export default function Work() {
    return (
      <section>
        <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Professional Experience</h1>
  
        <div className="space-y-12">
          {/* Synopsys */}
          <div className="flex flex-col">
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-1">
              <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">
                <a href="https://www.synopsys.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-all">Synopsys</a>
              </h2>
              <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Jul 2025 - Aug 2025</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Software Engineering Intern</p>
              <p className="text-xs text-neutral-500">Taipei, Taiwan</p>
            </div>
            <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed text-sm">
              <li>Resolved TSMC's 2nm legalizer pin access challenges by reformulating geometric verification as parallel string matching on GPU.</li>
              <li>Achieved <b>25x+ performance improvement</b> through CUDA kernel optimization with shared memory and reduced bank conflicts.</li>
              <li>Integrated solution into Fusion Compiler backend, impacting billion-scale verification API calls in production.</li>
            </ul>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">C++</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">CUDA</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">GPU Optimization</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">EDA</span>
            </div>
          </div>
  
          <hr className="border-neutral-200 dark:border-neutral-800" />
  
          {/* UC Capital */}
          <div className="flex flex-col">
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-1">
              <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">
                UC Capital
              </h2>
              <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Jun 2025 - Jul 2025</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">AI Quant Research Intern</p>
              <p className="text-xs text-neutral-500">Taipei, Taiwan</p>
            </div>
            <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed text-sm">
              <li>Developed and deployed time series forecasting models (XGBoost, CNN+LSTM) on AWS EC2 using a 2-year market dataset.</li>
              <li><b>Ranked 1st</b> (out of 20 interns) in the firm-wide competition, outperforming the existing model by 3.3% in forecast accuracy.</li>
            </ul>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Python</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Machine Learning</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Time Series</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">AWS EC2</span>
            </div>
          </div>
  
          <hr className="border-neutral-200 dark:border-neutral-800" />
  
          {/* Google */}
          <div className="flex flex-col">
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-1">
              <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">
                <a href="https://cloud.google.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-all">Google</a>
              </h2>
              <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Jun 2024 - Sep 2024</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Software Engineering Intern (gBMC Team, Google Cloud)</p>
              <p className="text-xs text-neutral-500">New Taipei, Taiwan</p>
            </div>
            <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed text-sm">
              <li>Engineered an out-of-band C++ daemon to monitor power faults on 75,000+ production x86 servers via I2C and PMBus protocols.</li>
              <li>Automated detection and analysis, reducing troubleshooting time by <b>150x</b> and slashing maintenance costs by <b>over 90%</b>.</li>
              <li>Created extensible diagnostic framework integrating with OpenBMC ecosystem through D-Bus messaging services and Redfish API endpoints, designed for multi-vendor compatibility using JSON-driven configuration.</li>
              <li>Drove collaboration between hardware vendors and internal power teams to establish unified fault reporting standards.</li>
            </ul>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">C++</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Embedded Linux</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">OpenBMC</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">D-Bus</span>
            </div>
          </div>
  
          <hr className="border-neutral-200 dark:border-neutral-800" />
  
          {/* WorldQuant */}
          <div className="flex flex-col">
            <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-1">
              <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">
                <a href="https://www.worldquant.com/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-all">WorldQuant</a>
              </h2>
              <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Oct 2023 - Present</span>
            </div>
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm text-blue-600 dark:text-blue-400 font-medium">Research Consultant</p>
              <p className="text-xs text-neutral-500">Taipei, Taiwan</p>
            </div>
            <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed text-sm">
              <li>Architected an alpha generator leveraging genetic algorithms and backtesting data to evolve high-potential alphas, achieving <b>50x efficiency</b> over manual methods.</li>
              <li>Developed a testing worker integrated with the BRAIN simulation platform, streamlining alpha backtesting, metric retrieval, and data visualization for a dataset of 100,000+ fields.</li>
              <li>Secured 1st place in a consultant-led hackathon.</li>
            </ul>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Python</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Quantitative Finance</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Genetic Algorithms</span>
              <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Data Analysis</span>
            </div>
          </div>
  
        </div>
      </section>
    )
  }