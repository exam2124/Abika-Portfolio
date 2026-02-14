import { motion } from 'framer-motion'

const About = () => {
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
            About <span className="gradient-text">Me</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover my journey in Artificial Intelligence and Data Science
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Professional Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Professional Summary
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                As an aspiring AI & Machine Learning professional, I am passionate about 
                developing intelligent systems that solve real-world problems. With strong 
                foundations in data analysis, machine learning algorithms, and programming, 
                I strive to bridge the gap between theoretical knowledge and practical applications.
              </p>
              <p>
                My academic journey in Artificial Intelligence and Data Science has equipped 
                me with the skills to transform complex data into actionable insights and 
                build predictive models that drive innovation across various domains.
              </p>
              <p>
                I am particularly interested in the intersection of machine learning, 
                data analytics, and emerging technologies, and I am eager to contribute 
                to projects that push the boundaries of what's possible with AI.
              </p>
            </div>
          </motion.div>

          {/* Career Objective */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Career Objective
            </h2>
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                To leverage my expertise in Artificial Intelligence and Data Science to 
                develop innovative solutions that address complex challenges. I aim to 
                work in environments that foster continuous learning and research, where 
                I can contribute to cutting-edge AI projects while expanding my technical 
                and analytical capabilities.
              </p>
              <p>
                My goal is to become a proficient AI engineer and researcher who can 
                translate business requirements into scalable, intelligent systems that 
                deliver measurable impact and value.
              </p>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 lg:col-span-2"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Education
            </h2>
            <div className="space-y-6">
              <div className="border-l-4 border-primary-600 pl-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  B.Tech Artificial Intelligence and Data Science
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-2">
                  • Currently pursuing undergraduate degree
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  • Focus on Machine Learning, Deep Learning, Data Analytics, and AI Systems
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  • Coursework includes Python Programming, Statistics, Database Management, 
                  and Cloud Computing
                </p>
              </div>
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 lg:col-span-2"
          >
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Areas of Interest
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Machine Learning</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Supervised & Unsupervised Learning, Neural Networks, Deep Learning
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Data Analytics</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Data Visualization, Statistical Analysis, Business Intelligence
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-primary-600 dark:text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Research & Innovation</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  AI Ethics, Emerging Technologies, Problem Solving
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default About
