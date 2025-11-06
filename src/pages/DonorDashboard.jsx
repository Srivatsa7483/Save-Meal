import React, { useState, useEffect } from 'react';
    import { motion } from 'framer-motion';
    import { Button } from '@/components/ui/button';
    import { Input } from '@/components/ui/input';
    import { Label } from '@/components/ui/label';
    import { Textarea } from '@/components/ui/textarea';
    import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
    import { useToast } from '@/components/ui/use-toast';
    import { PlusCircle, Trash2, Edit3, Package, Clock, MapPin } from 'lucide-react';

    const getExpiryColor = (hours) => {
      if (hours > 12) return 'bg-green-500 dark:bg-green-600'; // More than half-day
      if (hours >= 3 && hours <= 4) return 'bg-blue-500 dark:bg-blue-600'; // 3-4 hours
      if (hours < 2 && hours > 0) return 'bg-red-500 dark:bg-red-600'; // Less than 2 hours
      return 'bg-gray-500 dark:bg-gray-600'; // Default or expired
    };
    
    const getExpiryLabel = (hours) => {
        if (hours > 12) return 'Expires in >12 hrs';
        if (hours >=3 && hours <=4) return 'Expires in 3-4 hrs';
        if (hours < 2 && hours > 0) return `Expires in <2 hrs`;
        if (hours <= 0) return 'Expired';
        return `Expires in ${hours} hrs`;
    };


    const DonorDashboard = () => {
      const [donations, setDonations] = useState([]);
      const [isModalOpen, setIsModalOpen] = useState(false);
      const [currentDonation, setCurrentDonation] = useState(null); // For editing
      const [formData, setFormData] = useState({
        foodItem: '',
        quantity: '',
        expiryHours: '', // Storing as hours directly
        location: '',
        notes: ''
      });
      const { toast } = useToast();

      useEffect(() => {
        const storedDonations = JSON.parse(localStorage.getItem('donations')) || [];
        setDonations(storedDonations);
      }, []);

      useEffect(() => {
        localStorage.setItem('donations', JSON.stringify(donations));
      }, [donations]);

      const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
      };

      const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.foodItem || !formData.quantity || !formData.expiryHours || !formData.location) {
            toast({ title: "Error", description: "Please fill all required fields.", variant: "destructive" });
            return;
        }
        const newDonation = { 
            id: currentDonation ? currentDonation.id : Date.now(), 
            ...formData, 
            expiryHours: parseInt(formData.expiryHours, 10),
            status: 'Pending' 
        };

        if (currentDonation) {
          setDonations(donations.map(d => d.id === newDonation.id ? newDonation : d));
          toast({ title: "Success", description: "Donation updated successfully!" });
        } else {
          setDonations([newDonation, ...donations]);
          toast({ title: "Success", description: "Donation added successfully!" });
        }
        
        closeModal();
      };
      
      const openModal = (donation = null) => {
        setCurrentDonation(donation);
        if (donation) {
          setFormData({
            foodItem: donation.foodItem,
            quantity: donation.quantity,
            expiryHours: donation.expiryHours.toString(),
            location: donation.location,
            notes: donation.notes || ''
          });
        } else {
          setFormData({ foodItem: '', quantity: '', expiryHours: '', location: '', notes: '' });
        }
        setIsModalOpen(true);
      };

      const closeModal = () => {
        setIsModalOpen(false);
        setCurrentDonation(null);
        setFormData({ foodItem: '', quantity: '', expiryHours: '', location: '', notes: '' });
      };

      const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this donation?")) {
            setDonations(donations.filter(d => d.id !== id));
            toast({ title: "Deleted", description: "Donation removed.", variant: "destructive" });
        }
      };
      
      const sortedDonations = [...donations].sort((a, b) => a.expiryHours - b.expiryHours);


      return (
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-between items-center"
          >
            <h1 className="text-3xl font-bold gradient-text">My Donations</h1>
            <Button onClick={() => openModal()} className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold shadow-md">
              <PlusCircle className="mr-2 h-5 w-5" /> Add Donation
            </Button>
          </motion.div>

          {isModalOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
              onClick={closeModal}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-xl w-full max-w-lg"
                onClick={(e) => e.stopPropagation()}
              >
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-2xl font-semibold text-gray-800 dark:text-white">{currentDonation ? 'Edit' : 'Add New'} Donation</h2>
                  <div>
                    <Label htmlFor="foodItem">Food Item(s)</Label>
                    <Input id="foodItem" name="foodItem" value={formData.foodItem} onChange={handleInputChange} required className="bg-white dark:bg-gray-700"/>
                  </div>
                  <div>
                    <Label htmlFor="quantity">Quantity (e.g., 5 meals, 2 kgs)</Label>
                    <Input id="quantity" name="quantity" value={formData.quantity} onChange={handleInputChange} required className="bg-white dark:bg-gray-700"/>
                  </div>
                  <div>
                    <Label htmlFor="expiryHours">Expires in (Hours)</Label>
                    <Input id="expiryHours" name="expiryHours" type="number" min="0" value={formData.expiryHours} onChange={handleInputChange} required className="bg-white dark:bg-gray-700"/>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        e.g., 1 for <code className="bg-red-100 dark:bg-red-900 px-1 rounded">red</code>, 
                        3 for <code className="bg-blue-100 dark:bg-blue-900 px-1 rounded">blue</code>, 
                        13 for <code className="bg-green-100 dark:bg-green-900 px-1 rounded">green</code>.
                    </p>
                  </div>
                  <div>
                    <Label htmlFor="location">Pickup Location</Label>
                    <Input id="location" name="location" value={formData.location} onChange={handleInputChange} required className="bg-white dark:bg-gray-700"/>
                  </div>
                  <div>
                    <Label htmlFor="notes">Additional Notes (Optional)</Label>
                    <Textarea id="notes" name="notes" value={formData.notes} onChange={handleInputChange} className="bg-white dark:bg-gray-700"/>
                  </div>
                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={closeModal}>Cancel</Button>
                    <Button type="submit" className="bg-green-500 hover:bg-green-600 text-white">{currentDonation ? 'Update' : 'Add'} Donation</Button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}

          {sortedDonations.length === 0 && !isModalOpen ? (
            <motion.p 
                initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.2}}
                className="text-center text-gray-500 dark:text-gray-400 py-10 text-lg"
            >
                You haven't made any donations yet. Click "Add Donation" to get started!
            </motion.p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sortedDonations.map((donation, index) => (
                <motion.div
                  key={donation.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800">
                    <div className={`p-2 text-white text-xs font-semibold text-center ${getExpiryColor(donation.expiryHours)}`}>
                      {getExpiryLabel(donation.expiryHours)} - Status: {donation.status}
                    </div>
                    <CardHeader>
                      <CardTitle className="text-xl font-semibold text-gray-800 dark:text-white flex items-center">
                        <Package className="mr-2 h-6 w-6 text-green-500 dark:text-green-400"/> {donation.foodItem}
                      </CardTitle>
                      <CardDescription className="text-gray-600 dark:text-gray-400">{donation.quantity}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 text-sm">
                      <p className="flex items-center text-gray-700 dark:text-gray-300"><MapPin className="mr-2 h-4 w-4 text-blue-500 dark:text-blue-400"/> Location: {donation.location}</p>
                      {donation.notes && <p className="text-gray-600 dark:text-gray-400">Notes: {donation.notes}</p>}
                    </CardContent>
                    <CardFooter className="flex justify-end space-x-2 bg-gray-50 dark:bg-gray-700 p-4">
                      <Button variant="outline" size="sm" onClick={() => openModal(donation)} aria-label={`Edit donation for ${donation.foodItem}`}>
                        <Edit3 className="mr-1 h-4 w-4" /> Edit
                      </Button>
                      <Button variant="destructive" size="sm" onClick={() => handleDelete(donation.id)} aria-label={`Delete donation for ${donation.foodItem}`}>
                        <Trash2 className="mr-1 h-4 w-4" /> Delete
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      );
    };

    export default DonorDashboard;