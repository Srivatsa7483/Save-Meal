import React from 'react';
    import { motion } from 'framer-motion';
    import { Heart, Users, Target, ShieldCheck, UtensilsCrossed, FolderHeart as HandHeart, Home } from 'lucide-react';

    const StatCard = ({ icon, value, label, delay }) => (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay }}
        className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg text-center"
      >
        <div className="text-green-500 dark:text-green-400 mb-2">{icon}</div>
        <p className="text-3xl font-bold text-gray-800 dark:text-white">{value}</p>
        <p className="text-gray-600 dark:text-gray-300">{label}</p>
      </motion.div>
    );

    const AboutPage = () => {
      return (
        <div className="space-y-12">
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-12 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 dark:from-purple-700 dark:via-pink-700 dark:to-red-700 rounded-xl shadow-2xl text-white"
          >
            <motion.h1 
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
              className="text-5xl font-bold mb-4"
            >
              About SaveMeal
            </motion.h1>
            <motion.p 
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
              className="text-lg max-w-2xl mx-auto px-4"
            >
              We are a passionate team dedicated to bridging the gap between food surplus and food scarcity. Our mission is to create a sustainable solution for food waste while ensuring that no one in our community goes hungry.
            </motion.p>
          </motion.section>

          <section className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <img  class="rounded-lg shadow-xl w-full h-auto object-cover" alt="Team working together" src="https://images.unsplash.com/photo-1581056771370-4814aa6dd705" />
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-4"
            >
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Our Vision</h2>
              <p className="text-gray-700 dark:text-gray-300">
                To build a world where every meal is valued, and every person has access to nutritious food. We envision communities working together to eliminate hunger and food waste through innovative and compassionate solutions.
              </p>
              <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Our Values</h2>
              <ul className="list-none space-y-2 text-gray-700 dark:text-gray-300">
                <li className="flex items-center"><Heart className="w-5 h-5 mr-2 text-pink-500" /> Compassion: We approach our work with empathy and a deep concern for others.</li>
                <li className="flex items-center"><Users className="w-5 h-5 mr-2 text-blue-500" /> Collaboration: We believe in the power of partnership and community involvement.</li>
                <li className="flex items-center"><Target className="w-5 h-5 mr-2 text-green-500" /> Impact: We are committed to making a tangible difference in people's lives.</li>
                <li className="flex items-center"><ShieldCheck className="w-5 h-5 mr-2 text-yellow-500" /> Integrity: We operate with transparency, honesty, and accountability.</li>
              </ul>
            </motion.div>
          </section>
          
          <section className="py-12">
            <h2 className="text-3xl font-bold text-center mb-10 text-gray-800 dark:text-white">
              Our <span className="gradient-text">Impact So Far</span> (Simulated Data)
            </h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
              <StatCard icon={<UtensilsCrossed className="w-10 h-10" />} value="10,000+" label="Meals Saved" delay={0.1} />
              <StatCard icon={<HandHeart className="w-10 h-10" />} value="500+" label="Donors Active" delay={0.2} />
              <StatCard icon={<Users className="w-10 h-10" />} value="200+" label="Volunteers Engaged" delay={0.3} />
              <StatCard icon={<Home className="w-10 h-10" />} value="50+" label="Communities Served" delay={0.4} />
            </div>
          </section>

          <section className="text-center py-10 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg">
            <h2 className="text-3xl font-bold mb-4 text-gray-800 dark:text-white">Get Involved</h2>
            <p className="text-lg text-gray-700 dark:text-gray-300 mb-6 max-w-lg mx-auto">
              Whether you're a restaurant, an individual, or an organization, you can help. Donate food, volunteer your time, or spread the word.
            </p>
            <img  class="mx-auto rounded-lg shadow-md w-full max-w-md" alt="Volunteer hands holding a heart made of food" src="https://images.unsplash.com/photo-1498491480129-04f6d95c90be" />
          </section>
        </div>
      );
    };
    export default AboutPage;