import { motion } from 'framer-motion'

const Research = () => {
  const researchPapers = [
    {
      title: "Blockchain Technology Beyond Cryptocurrency",
      description: "An exploratory study on the applications of blockchain technology in various industries beyond financial transactions. This research examines the potential for blockchain in supply chain management, healthcare records, digital identity verification, and smart contracts.",
      keyFindings: [
        "Blockchain can enhance transparency and traceability in supply chains",
        "Smart contracts have potential to automate complex business processes",
        "Healthcare data security can be significantly improved through blockchain",
        "Digital identity management can be revolutionized using distributed ledger technology"
      ],
      methodologies: ["Literature Review", "Case Study Analysis", "Comparative Analysis"],
      status: "Completed",
      year: "2023"
    },
    {
      title: "AI Tools in Education: Impact on Learning Outcomes",
      description: "A comprehensive study on how artificial intelligence tools are transforming the educational landscape. This research analyzes the effectiveness of AI-powered learning platforms, personalized tutoring systems, and automated assessment tools in improving student engagement and academic performance.",
      keyFindings: [
        "AI-powered personalized learning improves student engagement by 40%",
        "Automated assessment tools reduce teacher workload by 60%",
        "Adaptive learning systems show significant improvement in concept retention",
        "Early intervention through AI analytics helps identify at-risk students"
      ],
      methodologies: ["Survey Research", "Data Analysis", "Experimental Study"],
      status: "In Progress",
      year: "2024"
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-blue-900 py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Research <span className="gradient-text">Work</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Exploring the frontiers of AI, blockchain, and educational technology
          </p>
        </motion.div>

        <div className="space-y-8">
          {researchPapers.map((paper, index) => (
            <motion.div
              key={paper.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                    {paper.title}
                  </h2>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span className="flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {paper.year}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      paper.status === 'Completed' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                    }`}>
                      {paper.status}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {paper.description}
              </p>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Key Findings
                  </h3>
                  <ul className="space-y-2">
                    {paper.keyFindings.map((finding, findingIndex) => (
                      <li key={findingIndex} className="flex items-start">
                        <svg className="w-5 h-5 text-primary-600 mt-0.5 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {finding}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    Research Methodologies
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {paper.methodologies.map((method, methodIndex) => (
                      <span
                        key={methodIndex}
                        className="px-3 py-1 text-sm font-medium rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200"
                      >
                        {method}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Research Interests Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Research Interests
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center p-6 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Blockchain Applications</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Exploring decentralized solutions for real-world problems
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI in Education</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Transforming learning experiences through intelligent systems
              </p>
            </div>
            
            <div className="text-center p-6 bg-gray-50 dark:bg-slate-700 rounded-lg">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Machine Learning Ethics</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Addressing ethical implications of AI systems
              </p>
            </div>
          </div>
        </motion.div>

        {/* Publications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Future Research Directions
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-primary-600 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 1.414L10.586 9.5H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Federated Learning in Healthcare</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Investigating privacy-preserving machine learning techniques for medical data analysis
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <svg className="w-5 h-5 text-primary-600 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 1.414L10.586 9.5H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Explainable AI for Decision Making</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Developing interpretable machine learning models for critical applications
                </p>
              </div>
            </div>
            
            <div className="flex items-start">
              <svg className="w-5 h-5 text-primary-600 mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 1.414L10.586 9.5H7a1 1 0 100 2h3.586l-1.293 1.293a1 1 0 101.414 1.414l3-3a1 1 0 000-1.414z" clipRule="evenodd" />
              </svg>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">IoT and Edge Computing Integration</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Exploring efficient AI deployment on edge devices for real-time applications
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Research
