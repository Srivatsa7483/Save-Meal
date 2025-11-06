import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card, CardContent, CardDescription,
  CardFooter, CardHeader, CardTitle
} from '@/components/ui/card';
import {
  Tabs, TabsContent, TabsList, TabsTrigger
} from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Eye, EyeOff, UserCheck, ShieldCheck } from 'lucide-react';

const LoginPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = (userType) => {
    const emailEl = document.getElementById(`${userType}-email`);
    const passwordEl = document.getElementById(`${userType}-password`);

    const email = emailEl?.value;
    const password = passwordEl?.value;

    if (!email || !password) {
      toast({
        title: "Missing Information",
        description: "Please fill in both email and password fields.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Login Successful!",
      description: `Welcome back, ${userType}! Redirecting to your dashboard...`,
      className: "bg-green-500 dark:bg-green-600 text-white border-green-500 dark:border-green-600"
    });

    setTimeout(() => {
      if (userType === 'donor') {
        navigate('/donor-dashboard');
      } else {
        navigate('/volunteer-dashboard');
      }
    }, 1500);
  };

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const LoginForm = ({ userType }) => {
    const icon = userType === 'donor'
      ? <UserCheck className="w-6 h-6 mr-2 text-green-500" />
      : <ShieldCheck className="w-6 h-6 mr-2 text-blue-500" />;

    return (
      <Card className="border-0 shadow-none bg-transparent">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-2">
            {icon}
            <CardTitle className="text-3xl font-bold capitalize bg-clip-text text-transparent bg-gradient-to-r from-green-500 to-teal-500 dark:from-green-400 dark:to-teal-400">
              {userType} Login
            </CardTitle>
          </div>
          <CardDescription className="text-gray-600 dark:text-gray-400">
            Enter your credentials to access your personalized dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor={`${userType}-email`} className="text-gray-700 dark:text-gray-300 font-medium">Email Address</Label>
            <Input
              id={`${userType}-email`}
              type="email"
              placeholder="you@example.com"
              required
              className="bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-emerald-500 dark:focus:ring-emerald-400 text-base py-3 px-4 rounded-lg"
            />
          </div>
          <div className="space-y-2 relative">
            <Label htmlFor={`${userType}-password`} className="text-gray-700 dark:text-gray-300 font-medium">Password</Label>
            <Input
              id={`${userType}-password`}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              required
              className="bg-white dark:bg-slate-700 border-gray-300 dark:border-slate-600 focus:border-emerald-500 dark:focus:border-emerald-400 focus:ring-emerald-500 dark:focus:ring-emerald-400 text-base py-3 px-4 rounded-lg"
            />
            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="absolute right-3 top-[calc(50%+6px)] -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            onClick={() => handleLogin(userType)}
            className="w-full bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white font-semibold shadow-lg py-3 text-base rounded-lg transform hover:scale-105 transition-transform duration-300"
          >
            Login as {userType}
          </Button>
        </CardFooter>
      </Card>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex items-center justify-center min-h-[calc(100vh-200px)] py-12"
    >
      <Tabs defaultValue="donor" className="w-full max-w-lg bg-white dark:bg-slate-800/70 backdrop-blur-md p-6 sm:p-10 rounded-2xl shadow-2xl border border-gray-200 dark:border-slate-700">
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
          <LoginForm userType="donor" />
        </TabsContent>
        <TabsContent value="volunteer">
          <LoginForm userType="volunteer" />
        </TabsContent>
        <p className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          New to SaveMeal? <a href="#" className="font-medium text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300 underline hover:no-underline transition-colors">Create an account</a>
        </p>
      </Tabs>
    </motion.div>
  );
};

export default LoginPage;