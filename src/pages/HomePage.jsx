import React from 'react';
    import { motion } from 'framer-motion';
    import { Button } from '@/components/ui/button';
    import { Link } from 'react-router-dom';
    import { FolderHeart as HandHeart, Users, UtensilsCrossed, ChevronRight } from 'lucide-react';

    const FeatureCard = ({ icon, title, description, delay }) => (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, delay }}
        className="bg-white dark:bg-slate-800 p-6 md:p-8 rounded-xl shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 flex flex-col items-center text-center transform hover:-translate-y-2"
      >
        <div className="p-4 md:p-5 bg-gradient-to-br from-green-400 via-teal-500 to-emerald-600 rounded-full mb-5 md:mb-6 text-white shadow-lg">
          {React.cloneElement(icon, { className: "w-8 h-8 md:w-10 md:h-10" })}
        </div>
        <h3 className="text-xl md:text-2xl font-semibold mb-2 md:mb-3 text-gray-800 dark:text-white">{title}</h3>
        <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm md:text-base">{description}</p>
      </motion.div>
    );

    const HomePage = () => {
      return (
        <div className="space-y-16 md:space-y-24">
          <motion.section
            className="relative text-center py-12 md:py-20 lg:py-24 overflow-hidden rounded-xl shadow-2xl"
          >
            <div className="absolute inset-0 z-0">
              <img  class="w-full h-full object-cover opacity-30 dark:opacity-20" alt="Blurred background of a vibrant community kitchen" src="https://images.unsplash.com/photo-1615803795424-a477dc508acf" />
              <div className="absolute inset-0 bg-gradient-to-t from-green-100/70 via-emerald-50/50 to-transparent dark:from-slate-900/80 dark:via-gray-900/60 dark:to-transparent"></div>
            </div>
            
            <div className="relative z-10 container mx-auto px-4">
              <motion.h1 
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 100 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold mb-4 md:mb-6"
              >
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-600 via-emerald-500 to-teal-600 dark:from-green-400 dark:via-emerald-300 dark:to-teal-400">
                  Waste Less,
                </span>
                <br className="sm:hidden"/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-pink-400 dark:via-purple-400 dark:to-indigo-400">
                  Share More.
                </span>
              </motion.h1>
              <motion.p 
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
                className="text-base sm:text-lg md:text-xl mb-8 md:mb-10 max-w-md sm:max-w-lg md:max-w-2xl mx-auto text-gray-700 dark:text-gray-300 px-2 sm:px-4"
              >
                Join <span className="font-semibold text-emerald-600 dark:text-emerald-400">SaveMeal</span> to connect surplus food with those who need it most. Together, we reduce waste and fight hunger.
              </motion.p>
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.6, type: "spring", stiffness: 100 }}
                className="space-y-4 sm:space-y-0 sm:space-x-4 flex flex-col sm:flex-row justify-center items-center"
              >
                <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold shadow-lg text-md md:text-lg py-3 px-6 md:px-8 rounded-lg transform hover:scale-105 transition-transform duration-300" asChild>
                  <Link to="/login">
                    Get Started <ChevronRight className="ml-1 md:ml-2 w-4 h-4 md:w-5 h-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-2 border-emerald-500 text-emerald-600 dark:border-emerald-400 dark:text-emerald-400 hover:bg-emerald-500 hover:text-white dark:hover:bg-emerald-400 dark:hover:text-slate-900 font-semibold shadow-lg text-md md:text-lg py-3 px-6 md:px-8 rounded-lg transform hover:scale-105 transition-all duration-300" asChild>
                  <Link to="/about">Learn More</Link>
                </Button>
              </motion.div>
            </div>
          </motion.section>

          <section className="py-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-10 md:mb-12 text-gray-800 dark:text-white">
              How <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-500 to-pink-500">It Works</span>
            </h2>
            <div className="grid md:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
              <FeatureCard
                icon={<HandHeart />}
                title="Donate Food"
                description="Easily list your surplus food with details like expiry and location. Help make a difference."
                delay={0.2}
              />
              <FeatureCard
                icon={<Users />}
                title="Volunteer Connects"
                description="Our dedicated volunteers get notified, pick up, and deliver the food to partner organizations."
                delay={0.4}
              />
              <FeatureCard
                icon={<UtensilsCrossed />}
                title="Nourish Communities"
                description="Ensure that good food reaches orphanages, old age homes, and underserved areas, reducing waste and nourishing lives."
                delay={0.6}
              />
            </div>
          </section>

          <section className="py-12 md:py-16 bg-gradient-to-br from-teal-50 via-emerald-100 to-green-100 dark:from-slate-800 dark:via-gray-800 dark:to-slate-700 rounded-xl shadow-xl">
            <div className="container mx-auto px-4 text-center">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 text-gray-800 dark:text-white">
                Join Our <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-teal-600">Mission</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-700 dark:text-gray-300 mb-8 md:mb-10 max-w-lg md:max-w-xl mx-auto leading-relaxed">
                Every contribution, big or small, helps us build a hunger-free community.
                Your action today can bring a meal to someone's table tomorrow.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="w-full h-56 sm:h-64 md:h-80 rounded-xl shadow-2xl overflow-hidden group"
                >
                  <img  class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out" alt="Smiling volunteer distributing food packages to children" src="https://images.unsplash.com/photo-1593113646773-028c64a8f1b8" />
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="w-full h-56 sm:h-64 md:h-80 rounded-xl shadow-2xl overflow-hidden group"
                >
                  <img  class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500 ease-in-out" alt="Fresh produce and packaged meals ready for donation" src="https://images.unsplash.com/photo-1569420067112-b57b4f024595" />
                </motion.div>
              </div>
               <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="mt-10 md:mt-12"
                >
                <Button size="lg" className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white font-semibold shadow-lg text-md md:text-lg py-3 px-8 md:px-10 rounded-lg transform hover:scale-105 transition-transform duration-300" asChild>
                    <Link to="/login">
                    Become a Part of Change <ChevronRight className="ml-1 md:ml-2 w-4 h-4 md:w-5 h-5" />
                    </Link>
                </Button>
                </motion.div>
            </div>
          </section>
        </div>
      );
    };

    export default HomePage;