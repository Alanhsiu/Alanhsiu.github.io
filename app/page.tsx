import Link from 'next/link';

export default function Page() {
  return (
    <section>
      <h1 className="mb-8 text-2xl font-semibold tracking-tighter">
        Hi, I'm Cheng-Hsiu (Alan) Hsieh 👋
      </h1>
      <p className="mb-4 text-neutral-800 dark:text-neutral-200 leading-relaxed">
        I am an M.S. student in Electrical & Computer Engineering at the <a href="https://www.ece.ucla.edu/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline transition-all">University of California, Los Angeles (UCLA)</a>, previously graduating from <a href="https://web.ee.ntu.edu.tw/" target="_blank" rel="noopener noreferrer" className="font-semibold text-blue-600 dark:text-blue-400 hover:underline transition-all">National Taiwan University (NTU)</a> with a B.S. in Electrical Engineering. 
      </p>
      <p className="mb-10 text-neutral-800 dark:text-neutral-200 leading-relaxed">
        My expertise spans Software Engineering, Electronic Design Automation (EDA), and AI/ML. I am passionate about building high-performance systems, accelerating algorithms with GPUs, and solving complex architecture challenges.
      </p>

      {/* Education Section */}
      <h2 className="mb-4 text-xl font-semibold tracking-tighter">Education</h2>
      <div className="mb-10 flex flex-col space-y-4 text-neutral-800 dark:text-neutral-200">
        <div className="border-l-2 border-neutral-300 dark:border-neutral-700 pl-4">
          <div className="flex flex-col md:flex-row justify-between font-medium">
            <a href="https://www.ucla.edu/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-all">University of California, Los Angeles (UCLA)</a>
            <span className="text-neutral-500 text-sm">Sep 2025 - Jun 2027</span>
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">M.S. in Electrical & Computer Engineering (GPA: 4.0/4.0)</div>
          <div className="text-sm text-neutral-500 mt-1">Coursework: Embedded Systems, VLSI Design Automation, Neural Networks and Deep Learning, Large-Scale Data Mining
          </div>
        </div>
        <div className="border-l-2 border-neutral-300 dark:border-neutral-700 pl-4">
          <div className="flex flex-col md:flex-row justify-between font-medium">
            <a href="https://www.ntu.edu.tw/english/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-all">National Taiwan University (NTU)</a>
            <span className="text-neutral-500 text-sm">Sep 2020 - Jan 2025</span>
          </div>
          <div className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">B.S. in Electrical Engineering (Last 60 GPA: 4.3/4.3 | Top 1 out of 262)</div>
          <div className="text-sm text-neutral-500 mt-1">Honors: NTU President Award, Dean's List Award (3 times)</div>
        </div>
      </div>

      {/* Publications Section */}
      <h2 className="mb-4 text-xl font-semibold tracking-tighter">Publications</h2>
      <ul className="mb-10 flex flex-col space-y-5 text-neutral-800 dark:text-neutral-200">
        <li className="flex flex-col">
          <span className="font-medium">Mixed-Size 3D Analytical Placement with Heterogeneous Technology Nodes</span>
          <span className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            Y.-J. Chen, <b className="text-neutral-900 dark:text-white">C.-H. Hsieh</b>, P.-H. Su, S.-H. Chen, and Y.-W. Chang. <br/>
            In <a href="https://www.dac.com/" target="_blank" rel="noopener noreferrer" className="italic hover:text-blue-600 transition-all">ACM/IEEE Design Automation Conference (DAC) 2024</a>
          </span>
        </li>
        <li className="flex flex-col">
          <span className="font-medium">Dynamic-SUPERB Phase-2: A Collaboratively Expanding Benchmark for Measuring the Capabilities of Spoken Language Models with 180 Tasks</span>
          <span className="text-sm text-neutral-600 dark:text-neutral-400 mt-1">
            C.-Y. Huang et al., including <b className="text-neutral-900 dark:text-white">C.-H. Hsieh</b> and H.-Y. Lee. <br/>
            In <a href="https://iclr.cc/" target="_blank" rel="noopener noreferrer" className="italic hover:text-blue-600 transition-all">International Conference on Learning Representations (ICLR) 2024</a>
          </span>
        </li>
      </ul>

      {/* Awards Section */}
      <h2 className="mb-4 text-xl font-semibold tracking-tighter">Selected Awards & Honors</h2>
      <ul className="mb-10 list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 text-sm leading-relaxed">
        <li><b>Global 1st Place</b>, <a href="https://iccad-contest.org/" target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 hover:underline">IEEE/ACM CAD Contest at ICCAD</a> (Nov 2023)</li>
        <li><b>Global 2nd Place</b>, ACM/SIGDA CADathlon at ICCAD - <i>Olympic Games of EDA</i> (Oct 2023)</li>
        <li><b>Enterprise Prize 1st Place</b>, Best Creativity, Most Popular Awards at MakeNTU - <i>Taiwan's Largest Hackathon</i> (May 2021)</li>
        <li><b>Top Recipient</b>, H. C. Lin Memorial Scholarship - <i>Taiwan's Most Prestigious Scholarship</i> (Dec 2023)</li>
        <li><b>Finalist & Golden Level</b>, WorldQuant BRAIN Alphathon (Sep 2023)</li>
        <li><b>College Student Research Scholarship</b> (2 times) & Creativity Award, National Science Council</li>
      </ul>

      {/* Teaching & Leadership Section */}
      <h2 className="mb-4 text-xl font-semibold tracking-tighter">Teaching & Leadership</h2>
      <div className="mb-10 flex flex-col space-y-5 text-neutral-800 dark:text-neutral-200 text-sm">
        <div>
          <div className="font-medium text-base">Teaching Assistant, Introduction to Generative AI (Spring 2024)</div>
          <div className="text-neutral-600 dark:text-neutral-400 mt-1">Advisor: Prof. Hung-Yi Lee. Managed homework design, student consultations, and lectures for a course with 3,000+ students.</div>
        </div>
        <div>
          <div className="font-medium text-base">Teaching Assistant, Algorithms (Spring 2023)</div>
          <div className="text-neutral-600 dark:text-neutral-400 mt-1">Advisor: Prof. Iris Hui-Ru Jiang. Hosted weekly office hours, provided coding mentorship, and co-designed exams.</div>
        </div>
        <div>
          <div className="font-medium text-base">President, Student Dormitory Committee (Aug 2022 - Jul 2024)</div>
          <div className="text-neutral-600 dark:text-neutral-400 mt-1">Addressed concerns for 500+ residents and coordinated with university administration, achieving highest evaluation scores.</div>
        </div>
        <div>
          <div className="font-medium text-base">Academic Officer, NTU FinTech Club (Sep 2023 - Present)</div>
          <div className="text-neutral-600 dark:text-neutral-400 mt-1">Coached members in quantitative trading strategies, guiding the team to 1st place in an intercollegiate competition.</div>
        </div>
      </div>

      {/* 超級豐富的 Technical Skills Section */}
      <h2 className="mb-4 text-xl font-semibold tracking-tighter">Technical Skills</h2>
      <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-neutral-800 dark:text-neutral-200">
        <div>
          <h3 className="font-semibold mb-2">Programming Languages</h3>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">Python, C/C++, JavaScript/TypeScript, Java, CUDA, Golang, C#, Swift, SQL, Shell, Verilog, TCL, Perl</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">AI / Machine Learning</h3>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">PyTorch, TensorFlow, scikit-learn, Keras, OpenCV, Hugging Face, NumPy, Pandas, Matplotlib</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Web Development</h3>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">React, Next.js, Node.js, Express, Flask, HTML/CSS, Tailwind CSS, PostgreSQL, MongoDB, Redis, Flutter, Prisma</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Cloud & DevOps</h3>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">Docker, Kubernetes, GCP, AWS, Azure, Git, Gerrit, Linux</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">VLSI & Hardware</h3>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">Synopsys (Design Compiler, PrimeTime, ICC2, Fusion Compiler), Cadence (Innovus, Virtuoso), FreeRTOS, Yocto/Bitbake, MCUs</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2">Tools & Frameworks</h3>
          <p className="leading-relaxed text-neutral-600 dark:text-neutral-400">CMake, Meson, Ninja, OpenMP, Systemd, D-Bus, REST APIs</p>
        </div>
      </div>

      {/* Social Links */}
      <div className="flex flex-wrap gap-4 mt-8">
        <a href="https://github.com/Alanhsiu" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-neutral-900 dark:hover:text-neutral-100 transition-all text-neutral-500">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="mr-2"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          GitHub
        </a>
        <a href="https://linkedin.com/in/Alanhsiu" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-neutral-900 dark:hover:text-neutral-100 transition-all text-neutral-500">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="mr-2"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
          LinkedIn
        </a>
        <a href="mailto:alan901101us@gmail.com" className="flex items-center hover:text-neutral-900 dark:hover:text-neutral-100 transition-all text-neutral-500">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
          Email
        </a>
      </div>
    </section>
  )
}