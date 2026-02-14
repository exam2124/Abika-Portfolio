import { motion } from 'framer-motion'

const Certifications = () => {
  const certifications = [
    {
      platform: 'Coursera',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 22C6.486 22 2 17.514 2 12S6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z"/>
          <path d="M12 6c-3.309 0-6 2.691-6 6s2.691 6 6 6 6-2.691 6-6-2.691-6-6-6zm0 10c-2.206 0-4-1.794-4-4s1.794-4 4-4 4 1.794 4 4-1.794 4-4 4z"/>
        </svg>
      ),
      courses: [
        {
          title: 'Machine Learning',
          instructor: 'Andrew Ng',
          organization: 'Stanford University',
          duration: '11 weeks',
          year: '2023',
          skills: ['Supervised Learning', 'Unsupervised Learning', 'Neural Networks', 'Deep Learning'],
          credential: 'Verified Certificate',
          description: 'Comprehensive introduction to machine learning, covering both theoretical foundations and practical applications.'
        },
        {
          title: 'Deep Learning Specialization',
          instructor: 'Andrew Ng',
          organization: 'deeplearning.ai',
          duration: '3 months',
          year: '2023',
          skills: ['Neural Networks', 'CNN', 'RNN', 'TensorFlow', 'Keras'],
          credential: 'Specialization Certificate',
          description: 'In-depth exploration of deep learning techniques and their applications in real-world scenarios.'
        },
        {
          title: 'Data Science Fundamentals',
          instructor: 'Multiple Instructors',
          organization: 'IBM',
          duration: '8 weeks',
          year: '2022',
          skills: ['Data Analysis', 'Python', 'SQL', 'Data Visualization'],
          credential: 'Professional Certificate',
          description: 'Foundational course covering essential data science concepts and tools.'
        }
      ]
    },
    {
      platform: 'LinkedIn Learning',
      icon: (
        <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      courses: [
        {
          title: 'Python for Data Science',
          instructor: 'Joe Marini',
          organization: 'LinkedIn Learning',
          duration: '4 hours',
          year: '2023',
          skills: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
          credential: 'Certificate of Completion',
          description: 'Hands-on Python programming specifically tailored for data science applications.'
        },
        {
          title: 'SQL Essential Training',
          instructor: 'Bill Weinman',
          organization: 'LinkedIn Learning',
          duration: '3 hours',
          year: '2023',
          skills: ['SQL', 'Database Design', 'Query Optimization'],
          credential: 'Certificate of Completion',
          description: 'Comprehensive SQL training covering database management and query writing.'
        },
        {
          title: 'React.js Essential Training',
          instructor: 'Morten Rand-Hendriksen',
          organization: 'LinkedIn Learning',
          duration: '5 hours',
          year: '2022',
          skills: ['React', 'JavaScript', 'Component Architecture', 'Hooks'],
          credential: 'Certificate of Completion',
          description: 'Modern React development including hooks, state management, and component design.'
        }
      ]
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
            Professional <span className="gradient-text">Certifications</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Continuous learning and professional development through industry-recognized certifications
          </p>
        </motion.div>

        {certifications.map((platform, platformIndex) => (
          <motion.div
            key={platform.platform}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: platformIndex * 0.2 }}
            className="mb-12"
          >
            <div className="flex items-center mb-8">
              <div className="w-16 h-16 bg-white dark:bg-slate-800 rounded-xl shadow-lg flex items-center justify-center mr-4">
                {platform.icon}
              </div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                {platform.platform}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {platform.courses.map((course, courseIndex) => (
                <motion.div
                  key={course.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: platformIndex * 0.2 + courseIndex * 0.1 }}
                  className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6"
                >
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      {course.instructor}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {course.organization}
                    </p>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                    {course.description}
                  </p>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      {course.duration}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {course.year}
                    </div>
                    <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                      </svg>
                      {course.credential}
                    </div>
                  </div>

                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Key Skills
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {course.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-2 py-1 text-xs font-medium rounded-full bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button className="w-full px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors text-sm font-medium">
                    View Certificate
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}

        {/* Learning Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Learning Statistics
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {certifications.reduce((acc, platform) => acc + platform.courses.length, 0)}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Total Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {certifications.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Platforms</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                500+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Learning Hours</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                25+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Skills Acquired</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Certifications
