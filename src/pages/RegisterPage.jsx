import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Eye, EyeOff, UserCheck, ShieldCheck } from 'lucide-react';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (userType) => {
    const nameEl = document.getElementById(`${userType}-name`);
    const emailEl = document.getElementById(`${userType}-email`);
    const phoneEl = document.getElementById(`${userType}-phone`);
    const passwordEl = document.getElementById(`${userType}-password`);

    const name = nameEl?.value;
    const email = emailEl?.value;
    const phone = phoneEl?.value;
    const password = passwordEl?.value;

    if (!name || !email || !phone || !password) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    if (!/^\d{10}$/.test(phone)) {
      toast({
        title: "Invalid Phone Number",
        description: "Phone number must be 10 digits.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Registration Successful!",
      description: `Welcome, ${userType}! Redirecting to login...`,
      className:
        "bg-green-500 dark:bg-green-600 text-white border-green-500 dark:border-green-600",
    });

    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const RegisterForm = ({ userType }) => {
    const icon =
      userType === 'donor' ? (
        <UserCheck className="w-6 h-6 mr-2 text-green-500" />
      ) : (
        <ShieldCheck className="w-6 h-6 mr-2 text-blue-500" />
      );

    return (
      <Card className="border-0 shadow-none bg-transparent">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-2">
            {icon}
            <CardTitle className="text-3xl font-bold capitalize bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-teal-500 dark:from-green-400 dark:to-teal-400">
              {userType} Registration
            </CardTitle>
          </div>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Enter your details to create an account.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label
              htmlFor={`${userType}-name`}
              className="text-gray-700 dark:text-gray-300 font-medium"
            >
              Full Name
            </Label>
            <Input
              id={`${userType}-name`}
              type="text"
              placeholder="John Doe"
              required
              className="bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:border-emerald-500 dark:focus:border-emerald-400 text-base py-3 px-4 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor={`${userType}-email`}
              className="text-gray-700 dark:text-gray-300 font-medium"
            >
              Email Address
            </Label>
            <Input
              id={`${userType}-email`}
              type="email"
              placeholder="you@example.com"
              required
              className="bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:border-emerald-500 dark:focus:border-emerald-400 text-base py-3 px-4 rounded-lg"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor={`${userType}-phone`}
              className="text-gray-700 dark:text-gray-300 font-medium"
            >
              Phone Number
            </Label>
            <div className="flex items-center">
              <span className="px-3 py-2 bg-gray-100 dark:bg-slate-700 border border-r-0 border-gray-300 dark:border-slate-600 rounded-l-lg text-gray-700 dark:text-gray-300 text-base">
                +91
              </span>
              <Input
                id={`${userType}-phone`}
                type="tel"
                placeholder="9876543210"
                pattern="[0-9]{10}"
                maxLength={10}
                required
                className="bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:border-emerald-500 dark:focus:border-emerald-400 text-base py-3 px-4 rounded-r-lg w-full"
              />
            </div>
          </div>

          <div className="space-y-2 relative">
            <Label
              htmlFor={`${userType}-password`}
              className="text-gray-700 dark:text-gray-300 font-medium"
            >
              Password
            </Label>
            <Input
              id={`${userType}-password`}
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              required
              className="bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:border-emerald-500 dark:focus:border-emerald-400 text-base py-3 px-4 rounded-lg"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-[calc(50%+6px)] -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => handleRegister(userType)}
            className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold shadow-lg py-3 text-base rounded-lg transform hover:scale-105 transition-transform duration-300"
          >
            Register as {userType}
          </Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12"
    >
      <Tabs
        defaultValue="donor"
        className="w-full max-w-lg bg-white dark:bg-slate-800/70 backdrop-blur-md p-6 sm:p-10 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700"
      >
        <TabsList className="grid w-full grid-cols-2 bg-gray-100 dark:bg-slate-700 p-1.5 rounded-xl mb-6">
          <TabsTrigger
            value="donor"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-green-500 data-[state=active]:to-teal-500 data-[state=active]:text-white data-[state=active]:shadow-xl py-3 text-base font-semibold rounded-lg transition-all duration-300"
          >
            I'm a Donor
          </TabsTrigger>
          <TabsTrigger
            value="volunteer"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-indigo-500 data-[state=active]:text-white data-[state=active]:shadow-xl py-3 text-base font-semibold rounded-lg transition-all duration-300"
          >
            I'm a Volunteer
          </TabsTrigger>
        </TabsList>
        <TabsContent value="donor">
          <RegisterForm userType="donor" />
        </TabsContent>
        <TabsContent value="volunteer">
          <RegisterForm userType="volunteer" />
        </TabsContent>
        <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account?{' '}
          <a
            href="/login"
            className="font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 underline hover:no-underline transition-colors"
          >
            Login here
          </a>
        </p>
      </Tabs>
    </motion.div>
  );
};

export default RegisterPage;
