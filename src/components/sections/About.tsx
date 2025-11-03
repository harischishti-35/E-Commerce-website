import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code, Lightbulb, Users, Globe } from 'lucide-react';

export const About: React.FC = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true,
  });

  const features = [
    {
      icon: <Code size={24} />,
      title: 'Clean Code',
      description: 'I write clean, maintainable code following best practices and design patterns.',
    },
    {
      icon: <Lightbulb size={24} />,
      title: 'Problem Solver',
      description: 'I enjoy tackling complex problems and finding elegant solutions.',
    },
    {
      icon: <Users size={24} />,
      title: 'Team Player',
      description: 'I thrive in collaborative environments and value open communication.',
    },
    {
      icon: <Globe size={24} />,
      title: 'Continuous Learner',
      description: 'I\'m constantly exploring new technologies and improving my skills.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-800">
      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title relative inline-block">
            About Me
            <span className="absolute bottom-0 left-0 w-full h-1 bg-primary-500 transform -translate-y-2"></span>
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 items-center">
          <motion.div
            className="w-full md:w-5/12"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              <motion.div
                className="w-full h-auto rounded-lg overflow-hidden shadow-xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                <img
                  src="https://images.pexels.com/photos/4974915/pexels-photo-4974915.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                  alt="About Me"
                  className="w-full h-auto"
                />
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-6 -right-6 bg-primary-500 text-white p-4 rounded-lg shadow-lg"
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : { scale: 0 }}
                transition={{ delay: 0.6, type: 'spring', stiffness: 300, damping: 15 }}
              >
                <p className="font-bold text-lg">5+ Years</p>
                <p className="text-sm">Experience</p>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            className="w-full md:w-7/12"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
              Professional Software Engineer & Web Developer
            </h3>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              I'm a passionate software engineer with over 5 years of experience creating web applications and digital experiences. My journey in software development began with a curiosity about how websites work, which led me to pursue a career in web development.
            </p>
            
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              I specialize in building modern, responsive web applications using technologies like React, Node.js, and TypeScript. My approach combines technical expertise with a strong focus on user experience, ensuring that the solutions I build are not only functionally robust but also intuitive and enjoyable to use.
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 bg-primary-100 dark:bg-primary-900/50 p-3 rounded-lg text-primary-600 dark:text-primary-400">
                    {feature.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};