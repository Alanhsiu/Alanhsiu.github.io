export const metadata = {
  title: 'Projects',
  description: 'Selected research, EDA, and software engineering projects.',
}

export default function Projects() {
  return (
    <section>
      <h1 className="font-semibold text-2xl mb-8 tracking-tighter">Selected Projects & Research</h1>

      <div className="space-y-12">
        {/* Project 1 */}
        <div className="flex flex-col">
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-2">
            <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">GPU/ML-Enhanced Large Scale Global Routing</h2>
            <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Jan 2024 - Jan 2025</span>
          </div>
          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">🏆 NSTC Research Award Winner</p>
          <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed">
            <li>Engineered a high-performance, GPU-accelerated global router for large-scale industrial designs with over 200 million pins.</li>
            <li>Implemented a hybrid of Reinforcement Learning (RL) and rule-based policies to make intelligent, timing-driven routing decisions.</li>
            <li>Outperformed state-of-the-art routers on multiple industry benchmarks, achieving a <b>16x computational speedup</b> against GAMER and improving critical timing (WNS) by over 55% against Instant GR.</li>
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">C/C++</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">CUDA</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Machine Learning</span>
          </div>
        </div>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* Project 2 */}
        <div className="flex flex-col">
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-2">
            <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">Mixed-Size 3D Analytical Placement</h2>
            <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Feb 2023 - Nov 2023</span>
          </div>
          <p className="text-sm text-blue-600 dark:text-blue-400 font-medium mb-3">🥇 Global 1st Place at IEEE/ACM CAD Contest</p>
          <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed">
            <li>Architected a scalable, true-3D analytical placer for large-scale, F2F stacked ICs, proven on complex industrial designs with 740k+ cells.</li>
            <li>Utilized a multi-technology objective function and HBT-cell co-optimization to directly optimize for the final PPA.</li>
            <li>Delivered a state-of-the-art placer that achieved 6.4% performance gains over the 2nd-place team.</li>
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">EDA Algorithm</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">C++</span>
          </div>
        </div>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* Project 3 */}
        <div className="flex flex-col">
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-2">
            <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">Text-Guided Voice Conversion</h2>
            <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Aug 2023 - Dec 2024</span>
          </div>
          <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed">
            <li>Developed a novel, end-to-end RLAIF pipeline for voice conversion, leveraging the Hugging Face TRL library to fine-tune transformer models with Direct Preference Optimization (DPO).</li>
            <li>Engineered a multi-objective reward function by fusing CLAPS, ASR, and MOS signals to improve alignment and vocal fidelity.</li>
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Python</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">PyTorch</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">NLP / Speech</span>
          </div>
        </div>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* Project 4 */}
        <div className="flex flex-col">
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-2">
            <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">Intelligent IoT-Enabled Waste Collection System</h2>
            <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Apr 2023 - May 2023</span>
          </div>
          <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed">
            <li>Engineered a complete autonomous navigation system on ESP32 and PSoC microcontrollers, using ultrasonic sensors for dynamic obstacle avoidance and a fine-tuned PID controller for precise line tracking.</li>
            <li>Architected the underlying embedded system with FreeRTOS for real-time performance and utilized AWS IoT for remote dispatch.</li>
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">C/C++</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Embedded Systems</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">FreeRTOS</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">AWS IoT</span>
          </div>
        </div>

        <hr className="border-neutral-200 dark:border-neutral-800" />

        {/* Project 5 */}
        <div className="flex flex-col">
          <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-baseline mb-2">
            <h2 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">NTUEE+ Alumni Platform</h2>
            <span className="text-sm text-neutral-500 tabular-nums md:ml-4">Jul 2022 - Jun 2023</span>
          </div>
          <ul className="list-disc list-inside text-neutral-800 dark:text-neutral-200 space-y-2 mb-4 leading-relaxed">
            <li>Architected a full-stack platform serving 1,000+ users with Node.js RESTful API, JWT authentication, React frontend, real-time WebSocket chat, and MongoDB database.</li>
            <li>Built a CI/CD pipeline with Docker for automated GCP deployment, and reduced database query latency by 40% via indexing.</li>
          </ul>
          <div className="flex flex-wrap gap-2 mt-2">
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">React</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Node.js</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">MongoDB</span>
            <span className="px-2 py-1 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded text-xs font-medium">Docker / GCP</span>
          </div>
        </div>

      </div>
    </section>
  )
}