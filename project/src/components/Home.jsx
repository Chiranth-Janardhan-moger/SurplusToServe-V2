// import React, { Suspense, useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Hero from "./Hero";
// import Features from "./Features";
// import Impact from "./Impact";
// import { motion } from "framer-motion";
// import { FiUsers, FiLogOut, FiPlusCircle, FiArrowRight } from "react-icons/fi";

// function Home({ setIsAuth }) {
//   const navigate = useNavigate();
//   const [isLoading, setIsLoading] = useState(true);
//   const [donors, setDonors] = useState([]);
//   const [showDonors, setShowDonors] = useState(false);
//   const [newDonors, setNewDonors] = useState(0);
//   const [showNgoForm, setShowNgoForm] = useState(false);
//   const [ngoData, setNgoData] = useState({
//     name: "",
//     address: "",
//     contact: "",
//     secretKey: "",
//   });

//   // Authentication check
//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     // Simulate loading for better UX
//     const timer = setTimeout(() => setIsLoading(false), 1500);
//     return () => clearTimeout(timer);
//   }, [navigate]);

//   // Fetch donors function
//   const fetchDonors = async () => {
//     try {
//       const response = await fetch("http://localhost:4040/donors");
//       const data = await response.json();
//       setDonors(data);
//       setShowDonors(true);
//     } catch (error) {
//       console.error("Error fetching donors:", error);
//     }
//   };

//   // Fetch new donors count when component mounts
//   useEffect(() => {
//     const checkNewDonors = async () => {
//       try {
//         const response = await fetch("http://localhost:4040/donors");
//         const data = await response.json();
//         setNewDonors(data.length); 
//       } catch (error) {
//         console.error("Error checking new donors:", error);
//       }
//     };

//     checkNewDonors();
//   }, []);

//   // Handle NGO registration form submission
//   const handleNgoRegister = async (e) => {
//     e.preventDefault();
//     try {
//       const response = await fetch("http://localhost:4040/register-ngo", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(ngoData),
//       });

//       const result = await response.json();
//       if (result.success) {
//         alert("NGO Registered Successfully!");
//         setShowNgoForm(false);
//         setNgoData({ name: "", address: "", contact: "", secretKey: "" });
//       } else {
//         alert("NGO Registration Failed: " + result.message);
//       }
//     } catch (error) {
//       console.error("Error registering NGO:", error);
//     }
//   };

//   // Handle NGO input change
//   const handleNgoInputChange = (e) => {
//     setNgoData({ ...ngoData, [e.target.name]: e.target.value });
//   };

//   // Logout Function
//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     setIsAuth(false);
//     navigate("/login");
//   };

//   // Loading state
//   if (isLoading) {
//     return (
//       <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//         <motion.div
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="text-center"
//         >
//           <div className="w-16 h-16 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
//           <p className="mt-4 text-lg font-medium text-indigo-700">Loading your dashboard...</p>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       {/* Navigation Bar
//       <nav className="bg-white shadow-sm">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between h-16 items-center">
//             <div className="flex items-center">
//               <span className="text-xl font-bold text-indigo-600">DonationHub</span>
//             </div>
//             <div className="flex items-center space-x-4">
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={() => setShowNgoForm(!showNgoForm)}
//                 className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition-colors"
//               >
//                 <FiPlusCircle className="mr-2" />
//                 Register NGO
//               </motion.button>
              
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={fetchDonors}
//                 className="flex items-center px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
//               >
//                 <FiUsers className="mr-2" />
//                 View Donors
//               </motion.button>
              
//               <motion.button
//                 whileHover={{ scale: 1.05 }}
//                 whileTap={{ scale: 0.95 }}
//                 onClick={handleLogout}
//                 className="flex items-center px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors"
//               >
//                 <FiLogOut className="mr-2" />
//                 Logout
//               </motion.button>
//             </div>
//           </div>
//         </div>
//       </nav> */}

//       {/* Main Content */}
//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Stats Cards */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//           <motion.div 
//             initial={{ y: -20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
//           >
//             <h3 className="text-lg font-medium text-gray-500">Total Donors</h3>
//             <p className="mt-2 text-3xl font-bold text-indigo-600">{newDonors}</p>
//             <p className="mt-1 text-sm text-gray-500">Helping make a difference</p>
//           </motion.div>
          
//           <motion.div 
//             initial={{ y: -20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.4 }}
//             className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
//           >
//             <h3 className="text-lg font-medium text-gray-500">Recent Activity</h3>
//             <p className="mt-2 text-3xl font-bold text-green-600">+12%</p>
//             <p className="mt-1 text-sm text-gray-500">From last month</p>
//           </motion.div>
          
//           <motion.div 
//             initial={{ y: -20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.6 }}
//             className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
//           >
//             <h3 className="text-lg font-medium text-gray-500">Community Impact</h3>
//             <p className="mt-2 text-3xl font-bold text-purple-600">24+</p>
//             <p className="mt-1 text-sm text-gray-500">NGOs supported</p>
//           </motion.div>
//         </div>

//         {/* NGO Registration Form */}
//         {showNgoForm && (
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-white p-6 rounded-lg shadow-lg mb-8"
//           >
//             <h2 className="text-xl font-bold text-gray-800 mb-4">Register New NGO</h2>
//             <form onSubmit={handleNgoRegister}>
//               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">NGO Name</label>
//                   <input
//                     type="text"
//                     name="name"
//                     value={ngoData.name}
//                     onChange={handleNgoInputChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
//                   <input
//                     type="text"
//                     name="address"
//                     value={ngoData.address}
//                     onChange={handleNgoInputChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Contact</label>
//                   <input
//                     type="text"
//                     name="contact"
//                     value={ngoData.contact}
//                     onChange={handleNgoInputChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
//                     required
//                   />
//                 </div>
//                 <div>
//                   <label className="block text-sm font-medium text-gray-700 mb-1">Secret Key</label>
//                   <input
//                     type="password"
//                     name="secretKey"
//                     value={ngoData.secretKey}
//                     onChange={handleNgoInputChange}
//                     className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
//                     required
//                   />
//                 </div>
//               </div>
//               <div className="mt-6 flex justify-end space-x-3">
//                 <button
//                   type="button"
//                   onClick={() => setShowNgoForm(false)}
//                   className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700"
//                 >
//                   Register NGO
//                 </button>
//               </div>
//             </form>
//           </motion.div>
//         )}

//         {/* Donors List */}
//         {showDonors && (
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             className="bg-white p-6 rounded-lg shadow-lg mb-8"
//           >
//             <div className="flex justify-between items-center mb-4">
//               <h2 className="text-xl font-bold text-gray-800">Our Generous Donors</h2>
//               <button
//                 onClick={() => setShowDonors(false)}
//                 className="text-sm text-indigo-600 hover:text-indigo-800"
//               >
//                 Close
//               </button>
//             </div>
//             <div className="overflow-x-auto">
//               <table className="min-w-full divide-y divide-gray-200">
//                 <thead className="bg-gray-50">
//                   <tr>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
//                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
//                   </tr>
//                 </thead>
//                 <tbody className="bg-white divide-y divide-gray-200">
//                   {donors.map((donor, index) => (
//                     <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{donor.name}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{donor.email}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-medium">${donor.amount}</td>
//                       <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(donor.date).toLocaleDateString()}</td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </motion.div>
//         )}

//         {/* Main Sections */}
//         <Suspense fallback={
//           <div className="flex justify-center items-center h-64">
//             <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
//           </div>
//         }>
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//           >
//             <Hero />
//           </motion.div>
          
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1 }}
//             className="my-12"
//           >
//             <Features />
//           </motion.div>
          
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1.2 }}
//             className="my-12"
//           >
//             <Impact />
//           </motion.div>
//         </Suspense>

//         {/* Call to Action */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1.4 }}
//           className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white mb-8"
//         >
//           <div className="max-w-3xl mx-auto text-center">
//             <h2 className="text-3xl font-bold mb-4">Ready to make a bigger impact?</h2>
//             <p className="text-lg mb-6">Join our community of donors and help us support more NGOs in need.</p>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="px-8 py-3 bg-white text-indigo-600 rounded-lg font-medium flex items-center mx-auto"
//             >
//               Get Started <FiArrowRight className="ml-2" />
//             </motion.button>
//           </div>
//         </motion.div>
//       </main>

//       {/* Footer */}
//       <footer className="bg-gray-800 text-white py-8">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//           <div className="md:flex md:justify-between">
//             <div className="mb-8 md:mb-0">
//               <h3 className="text-xl font-bold">DonationHub</h3>
//               <p className="mt-2 text-gray-400">Bridging the gap between donors and NGOs</p>
//             </div>
//             <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
//               <div>
//                 <h4 className="text-sm font-semibold uppercase tracking-wider">About</h4>
//                 <ul className="mt-4 space-y-2">
//                   <li><a href="#" className="text-gray-400 hover:text-white">Our Mission</a></li>
//                   <li><a href="#" className="text-gray-400 hover:text-white">Team</a></li>
//                   <li><a href="#" className="text-gray-400 hover:text-white">Careers</a></li>
//                 </ul>
//               </div>
//               <div>
//                 <h4 className="text-sm font-semibold uppercase tracking-wider">Support</h4>
//                 <ul className="mt-4 space-y-2">
//                   <li><a href="#" className="text-gray-400 hover:text-white">Help Center</a></li>
//                   <li><a href="#" className="text-gray-400 hover:text-white">Contact Us</a></li>
//                   <li><a href="#" className="text-gray-400 hover:text-white">FAQ</a></li>
//                 </ul>
//               </div>
//               <div>
//                 <h4 className="text-sm font-semibold uppercase tracking-wider">Legal</h4>
//                 <ul className="mt-4 space-y-2">
//                   <li><a href="#" className="text-gray-400 hover:text-white">Privacy</a></li>
//                   <li><a href="#" className="text-gray-400 hover:text-white">Terms</a></li>
//                   <li><a href="#" className="text-gray-400 hover:text-white">Cookie Policy</a></li>
//                 </ul>
//               </div>
//             </div>
//           </div>
//           <div className="mt-8 border-t border-gray-700 pt-8 md:flex md:items-center md:justify-between">
//             <p className="text-gray-400 text-sm">&copy; 2023 DonationHub. All rights reserved.</p>
//             <div className="mt-4 md:mt-0 flex space-x-6">
//               <a href="#" className="text-gray-400 hover:text-white">
//                 <span className="sr-only">Facebook</span>
//                 <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
//                   <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
//                 </svg>
//               </a>
//               <a href="#" className="text-gray-400 hover:text-white">
//                 <span className="sr-only">Twitter</span>
//                 <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
//                   <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
//                 </svg>
//               </a>
//               <a href="#" className="text-gray-400 hover:text-white">
//                 <span className="sr-only">Instagram</span>
//                 <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
//                   <path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" />
//                 </svg>
//               </a>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default Home;


import React, { Suspense, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "./Hero";
import Features from "./Features";
import Impact from "./Impact";
import { motion, AnimatePresence } from "framer-motion";
import { FiUsers, FiLogOut, FiPlusCircle, FiArrowRight, FiStar, FiTrendingUp, FiHeart, FiGlobe, FiShield, FiZap, FiMail, FiPhone, FiMapPin, FiTwitter, FiFacebook, FiInstagram, FiLinkedin } from "react-icons/fi";

function Home({ setIsAuth }) {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [donors, setDonors] = useState([]);
  const [showDonors, setShowDonors] = useState(false);
  const [newDonors, setNewDonors] = useState(0);
  const [showNgoForm, setShowNgoForm] = useState(false);
  const [ngoData, setNgoData] = useState({
    name: "",
    address: "",
    contact: "",
    secretKey: "",
  });

  // Authentication check
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    // Simulate loading for better UX
    const timer = setTimeout(() => setIsLoading(false), 1500);
    return () => clearTimeout(timer);
  }, [navigate]);

  // Fetch donors function
  const fetchDonors = async () => {
    try {
      const response = await fetch("http://localhost:4040/donors");
      const data = await response.json();
      setDonors(data);
      setShowDonors(true);
    } catch (error) {
      console.error("Error fetching donors:", error);
    }
  };

  // Fetch new donors count when component mounts
  useEffect(() => {
    const checkNewDonors = async () => {
      try {
        const response = await fetch("http://localhost:4040/donors");
        const data = await response.json();
        setNewDonors(data.length); 
      } catch (error) {
        console.error("Error checking new donors:", error);
      }
    };

    checkNewDonors();
  }, []);

  // Handle NGO registration form submission
  const handleNgoRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:4040/register-ngo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ngoData),
      });

      const result = await response.json();
      if (result.success) {
        alert("NGO Registered Successfully!");
        setShowNgoForm(false);
        setNgoData({ name: "", address: "", contact: "", secretKey: "" });
      } else {
        alert("NGO Registration Failed: " + result.message);
      }
    } catch (error) {
      console.error("Error registering NGO:", error);
    }
  };

  // Handle NGO input change
  const handleNgoInputChange = (e) => {
    setNgoData({ ...ngoData, [e.target.name]: e.target.value });
  };

  // Logout Function
  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAuth(false);
    navigate("/login");
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 12,
      },
    },
  };

  const floatingAnimation = {
    y: [-10, 10, -10],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  const pulseAnimation = {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  // Loading state with enhanced animation
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
        
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-center z-10"
        >
          <motion.div
            className="relative"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-20 h-20 border-4 border-transparent border-t-purple-400 border-r-blue-400 rounded-full"></div>
            <div className="absolute inset-2 w-16 h-16 border-4 border-transparent border-b-pink-400 border-l-cyan-400 rounded-full animate-spin"></div>
          </motion.div>
          <motion.p 
            className="mt-6 text-xl font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Loading your dashboard...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 min-h-screen relative overflow-hidden">
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
      </div>

    {/*  {/* Floating Navigation Bar*
      <motion.nav 
        className="fixed top-4 left-4 right-4 z-50 bg-white/80 backdrop-blur-xl shadow-2xl border border-white/20 rounded-2xl"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div 
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
                <FiHeart className="text-white text-lg" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                DonationHub
              </span>
            </motion.div>
            
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowNgoForm(!showNgoForm)}
                className="flex items-center px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 group"
              >
                <FiPlusCircle className="mr-2 group-hover:rotate-90 transition-transform duration-300" />
                Register NGO
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={fetchDonors}
                className="flex items-center px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 group"
              >
                <FiUsers className="mr-2 group-hover:scale-110 transition-transform duration-300" />
                View Donors
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLogout}
                className="flex items-center px-6 py-3 bg-white/50 backdrop-blur-sm text-gray-700 rounded-xl hover:bg-white/70 transition-all duration-300 border border-gray-200/50 group"
              >
                <FiLogOut className="mr-2 group-hover:translate-x-1 transition-transform duration-300" />
                Logout
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav> */}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-8">
        {/* Enhanced Stats Cards */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -10 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
                  <FiUsers className="text-white text-2xl" />
                </div>
                <motion.div animate={pulseAnimation}>
                  <FiTrendingUp className="text-green-500 text-xl" />
                </motion.div>
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">Total Donors</h3>
              <motion.p 
                className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                {newDonors}
              </motion.p>
              <p className="text-sm text-gray-500 mt-2">Helping make a difference</p>
            </div>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -10 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl">
                  <FiZap className="text-white text-2xl" />
                </div>
                <motion.div animate={floatingAnimation}>
                  <FiStar className="text-yellow-500 text-xl" />
                </motion.div>
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">Recent Activity</h3>
              <motion.p 
                className="text-4xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              >
                +12%
              </motion.p>
              <p className="text-sm text-gray-500 mt-2">From last month</p>
            </div>
          </motion.div>
          
          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -10 }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-40 transition-opacity duration-300"></div>
            <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl">
                  <FiGlobe className="text-white text-2xl" />
                </div>
                <motion.div animate={floatingAnimation}>
                  <FiShield className="text-blue-500 text-xl" />
                </motion.div>
              </div>
              <h3 className="text-lg font-medium text-gray-600 mb-2">Community Impact</h3>
              <motion.p 
                className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                24+
              </motion.p>
              <p className="text-sm text-gray-500 mt-2">NGOs supported</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Enhanced NGO Registration Form */}
        <AnimatePresence>
          {showNgoForm && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -50 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="relative mb-12"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-3xl blur opacity-20"></div>
              <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
                      <FiPlusCircle className="text-white text-2xl" />
                    </div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      Register New NGO
                    </h2>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowNgoForm(false)}
                    className="p-2 hover:bg-red-50 rounded-full transition-colors duration-200"
                  >
                    <FiPlusCircle className="text-red-500 rotate-45" />
                  </motion.button>
                </div>
                
                <form onSubmit={handleNgoRegister}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {Object.entries(ngoData).map(([key, value], index) => (
                      <motion.div
                        key={key}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="group"
                      >
                        <label className="block text-sm font-medium text-gray-700 mb-2 capitalize">
                          {key === 'secretKey' ? 'Secret Key' : key}
                        </label>
                        <motion.input
                          type={key === 'secretKey' ? 'password' : 'text'}
                          name={key}
                          value={value}
                          onChange={handleNgoInputChange}
                          className="w-full px-6 py-4 bg-white/50 backdrop-blur-sm border border-gray-200/50 rounded-2xl focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500 transition-all duration-300 group-hover:bg-white/70"
                          required
                          whileFocus={{ scale: 1.02 }}
                        />
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="mt-8 flex justify-end space-x-4">
                    <motion.button
                      type="button"
                      onClick={() => setShowNgoForm(false)}
                      className="px-6 py-3 bg-white/50 backdrop-blur-sm border border-gray-200/50 rounded-xl text-gray-700 hover:bg-white/70 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Cancel
                    </motion.button>
                    <motion.button
                      type="submit"
                      className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-300 group"
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <span className="flex items-center">
                        Register NGO
                        <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </span>
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enhanced Donors List */}
        <AnimatePresence>
          {showDonors && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              className="relative mb-12"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-3xl blur opacity-20"></div>
              <div className="relative bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/20">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center space-x-4">
                    <div className="p-3 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl">
                      <FiUsers className="text-white text-2xl" />
                    </div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
                      Our Generous Donors
                    </h2>
                  </div>
                  <motion.button
                    onClick={() => setShowDonors(false)}
                    className="px-4 py-2 text-sm text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors duration-200"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Close
                  </motion.button>
                </div>
                
                <div className="overflow-hidden rounded-2xl border border-gray-200/50">
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead className="bg-gradient-to-r from-gray-50 to-gray-100">
                        <tr>
                          {['Name', 'Email', 'Amount', 'Date'].map((header, index) => (
                            <th key={header} className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                              <motion.span
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                              >
                                {header}
                              </motion.span>
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="bg-white/50 divide-y divide-gray-200/50">
                        {donors.map((donor, index) => (
                          <motion.tr 
                            key={index}
                            className="hover:bg-white/70 transition-colors duration-200"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{donor.name}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{donor.email}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-emerald-600 font-semibold">${donor.amount}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(donor.date).toLocaleDateString()}</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Enhanced Main Sections */}
        <Suspense fallback={
          <div className="flex justify-center items-center h-64">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 border-4 border-transparent border-t-purple-500 border-r-pink-500 rounded-full"
            />
          </div>
        }>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 50 }}
          >
            <Hero />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, type: "spring", stiffness: 50 }}
            className="my-16"
          >
            <Features />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, type: "spring", stiffness: 50 }}
            className="my-16"
          >
            <Impact />
          </motion.div>
        </Suspense>

        {/* Enhanced Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, type: "spring", stiffness: 50 }}
          className="relative mb-16"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 rounded-3xl blur opacity-20"></div>
          <div className="relative bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 rounded-3xl p-12 text-white overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-20">
              {[...Array(10)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-4 h-4 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -50, 0],
                    opacity: [0.2, 0.8, 0.2],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>
            
            <div className="relative max-w-4xl mx-auto text-center">
              <motion.h2 
                className="text-4xl md:text-5xl font-bold mb-6"
                animate={{ scale: [1, 1.02, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                Ready to make a bigger impact?
              </motion.h2>
              <motion.p 
                className="text-xl mb-8 opacity-90"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.9 }}
                transition={{ delay: 0.5 }}
              >
                Join our community of donors and help us support more NGOs in need.
              </motion.p>
              <motion.button
                className="px-10 py-4 bg-white text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl font-bold text-lg flex items-center mx-auto group relative overflow-hidden"
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                style={{ backgroundColor: 'white' }}
              >
                <span className="relative z-10 text-purple-600 flex items-center">
                  Get Started 
                  <FiArrowRight className="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                  whileHover={{ scale: 1.1 }}
                />
              </motion.button>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Enhanced Footer */}
      <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white py-16 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
            y: [0, -100, 0],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
          }}
        />
      ))}
    </div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-1 md:col-span-2"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
              <FiHeart className="text-white text-xl" />
            </div>
            <span className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              DonationHub
            </span>
          </div>
          <p className="text-gray-400 text-lg mb-6 leading-relaxed">
            Connecting generous hearts with meaningful causes. Together, we're building a better world through transparent and impactful donations.
          </p>
          <div className="flex space-x-4">
            {[
              { icon: FiTwitter, href: '#', color: 'hover:text-blue-400' },
              { icon: FiFacebook, href: '#', color: 'hover:text-blue-600' },
              { icon: FiInstagram, href: '#', color: 'hover:text-pink-400' },
              { icon: FiLinkedin, href: '#', color: 'hover:text-blue-500' }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.href}
                className={`p-3 bg-gray-800 rounded-xl ${social.color} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
                whileHover={{ y: -5 }}
                whileTap={{ scale: 0.95 }}
              >
                <social.icon className="text-xl" />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
          <ul className="space-y-3">
            {['About Us', 'How It Works', 'NGO Partners', 'Success Stories', 'Contact'].map((link, index) => (
              <motion.li key={index} whileHover={{ x: 5 }}>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center group">
                  <FiArrowRight className="mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  {link}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-xl font-bold mb-6 text-white">Get In Touch</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-gray-400">
              <FiMail className="text-purple-400" />
              <span>hello@donationhub.com</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <FiPhone className="text-purple-400" />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center space-x-3 text-gray-400">
              <FiMapPin className="text-purple-400" />
              <span>123 Charity Lane, Hope City</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
      >
        <p className="text-gray-400 text-sm">
          © 2024 DonationHub. All rights reserved. Built with ❤️ for a better world.
        </p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Privacy Policy</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Terms of Service</a>
          <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">Cookie Policy</a>
        </div>
      </motion.div>
    </div>
  </footer>

  {/* Closing divs for the main container */}
</div>
);
}
export default Home;
