import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Package, MapPin, CheckCircle } from 'lucide-react';

const getExpiryColor = (hours) => {
  if (hours > 12) return 'border-l-4 border-green-500 dark:border-green-600';
  if (hours >= 3 && hours <= 4) return 'border-l-4 border-blue-500 dark:border-blue-600';
  if (hours < 2 && hours > 0) return 'border-l-4 border-red-500 dark:border-red-600';
  return 'border-l-4 border-gray-500 dark:border-gray-600';
};

const getExpiryScreenReaderLabel = (hours) => {
  if (hours > 12) return 'Low urgency: Expires in more than 12 hours.';
  if (hours >= 3 && hours <= 4) return 'Medium urgency: Expires in 3 to 4 hours.';
  if (hours < 2 && hours > 0) return 'High urgency: Expires in less than 2 hours.';
  if (hours <= 0) return 'Expired. Cannot be picked up.';
  return `Urgency: Expires in ${hours} hours.`;
};

const getExpiryDisplayLabel = (hours) => {
  if (hours > 12) return 'Expires in >12 hrs';
  if (hours >= 3 && hours <= 4) return 'Expires in 3-4 hrs';
  if (hours < 2 && hours > 0) return 'Expires in <2 hrs';
  if (hours <= 0) return 'Expired';
  return `Expires in ${hours} hrs`;
};

const VolunteerDashboard = () => {
  const [availableDonations, setAvailableDonations] = useState([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedDonations = JSON.parse(localStorage.getItem('donations')) || [];
    const pendingDonations = storedDonations
      .filter(d => d.status !== 'Collected' && d.expiryHours > 0)
      .sort((a, b) => a.expiryHours - b.expiryHours);
    setAvailableDonations(pendingDonations);
  }, []);

  const handleClaimDonation = (donationId) => {
    // Open external site
    window.open('https://html-coral-three.vercel.app/', '_blank');

    const donations = JSON.parse(localStorage.getItem('donations')) || [];
    const updatedDonations = donations.map(d => {
      if (d.id === donationId) {
        return { ...d, status: 'Collected', volunteerId: 'current_volunteer_id' };
      }
      return d;
    });

    localStorage.setItem('donations', JSON.stringify(updatedDonations));
    setAvailableDonations(prev => prev.filter(d => d.id !== donationId));
    toast({
      title: "Donation Claimed!",
      description: "You've successfully claimed this donation. Please arrange pickup.",
      variant: "default",
      className: "bg-green-500 text-white dark:bg-green-600"
    });
  };

  return (
    <div className="space-y-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl font-bold gradient-text"
      >
        Available Donations
      </motion.h1>

      {availableDonations.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center text-gray-500 dark:text-gray-400 py-10 text-lg"
        >
          No donations currently available for pickup. Check back soon!
        </motion.p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableDonations.map((donation, index) => (
            <motion.div
              key={donation.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              aria-label={`Donation: ${donation.foodItem}. ${getExpiryScreenReaderLabel(donation.expiryHours)} From: ${donation.location}.`}
            >
              <Card className={`overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800 ${getExpiryColor(donation.expiryHours)}`}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white flex items-center">
                        <Package className="mr-2 h-6 w-6 text-green-500 dark:text-green-400" /> {donation.foodItem}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-400">{donation.quantity}</CardDescription>
                    </div>
                    <span
                      className={`px-2 py-1 text-xs font-semibold rounded-full text-white ${
                        donation.expiryHours > 12
                          ? 'bg-green-500'
                          : donation.expiryHours >= 3 && donation.expiryHours <= 4
                            ? 'bg-blue-500'
                            : 'bg-red-500'
                        }`}
                      aria-hidden="true"
                    >
                      {getExpiryDisplayLabel(donation.expiryHours)}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <p className="flex items-center text-gray-700 dark:text-gray-300">
                    <MapPin className="mr-2 h-4 w-4 text-blue-500 dark:text-blue-400" />
                    Location: {donation.location}
                  </p>
                  {donation.notes && (
                    <p className="text-gray-600 dark:text-gray-400">Notes: {donation.notes}</p>
                  )}
                  <p className="text-xs text-gray-500 dark:text-gray-400 sr-only">
                    {getExpiryScreenReaderLabel(donation.expiryHours)}
                  </p>
                </CardContent>
                <CardFooter className="bg-gray-50 dark:bg-gray-700 p-4">
                  <Button
                    onClick={() => handleClaimDonation(donation.id)}
                    className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white font-semibold shadow-md"
                    disabled={donation.expiryHours <= 0}
                    aria-disabled={donation.expiryHours <= 0}
                  >
                    <CheckCircle className="mr-2 h-5 w-5" /> Claim Donation
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      <section className="mt-12 py-8 bg-gray-100 dark:bg-gray-800 rounded-xl shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white">
            Important Reminders for Volunteers
          </h2>
          <ul className="list-disc list-inside text-left max-w-xl mx-auto text-gray-700 dark:text-gray-300 space-y-2">
            <li>Always prioritize food safety and hygiene during pickup and delivery.</li>
            <li>Confirm pickup times and locations with donors if possible.</li>
            <li>Handle food items with care to maintain their quality.</li>
            <li>Report any issues or discrepancies immediately through the app or contact support.</li>
            <li>Thank donors for their contribution – a little appreciation goes a long way!</li>
          </ul>
          <img
            className="mt-6 mx-auto rounded-lg shadow-md w-full max-w-xs"
            alt="Volunteer with a delivery box"
            src="https://images.unsplash.com/photo-1701388486964-91f745c865ba"
          />
        </div>
      </section>
    </div>
  );
};

export default VolunteerDashboard;
