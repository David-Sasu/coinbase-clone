import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import coinbaseBlack from '../assets/coinbase-black.png';
import { FaApple, FaGoogle, FaKey } from 'react-icons/fa6';

const Signin = () => {
    const [isLoading, setIsLoading] = useState(true);
    const [email, setEmail] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // 1s splash screen for signin
        return () => clearTimeout(timer);
    }, []);

    if (isLoading) {
        return (
            <div className="fixed inset-0 bg-[#0A0B0D] flex items-center justify-center z-[9999]">
                <img src={coinbaseBlack} alt="Coinbase" className="h-16 animate-pulse" />
            </div>
        );
    }

    const isEmailEmpty = email.trim() === '';

    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center p-6 md:p-10 relative overflow-y-auto">
            {/* Top Branding - Fixed to Top Left Corner */}
            <div className="absolute top-6 left-6 md:top-10 md:left-10">
                <Link to="/">
                    <img src={coinbaseBlack} alt="Coinbase" className="h-5 md:h-6" />
                </Link>
            </div>

            {/* Main Content - Centered and narrow */}
            <div className="w-full max-w-[400px] mx-auto flex flex-col items-center mt-20 md:mt-32">
                <h1 className="text-2xl md:text-3xl font-extrabold text-left w-full mb-8 tracking-tight">
                    Sign in to Coinbase
                </h1>

                <div className="w-full flex flex-col gap-6 focus:ring-2 focus:ring-[#0052ff]/40">
                    <div className="flex flex-col gap-2 ">
                        <label className="text-sm font-bold text-gray-400 ">Email</label>
                        <input
                            type="email"
                            placeholder="Type in your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black border-2 border-white/10 rounded-[8px] p-4 focus:border-[#0052ff] outline-none transition-colors font-medium"
                        />
                    </div>

                   <button
                        disabled={isEmailEmpty}
                        className={`w-full py-4 rounded-full font-semibold text-base transition
                             ${
                                 isEmailEmpty
                                 ? "bg-[#2a3f73] text-white/40 cursor-not-allowed"
                                  : "bg-[#0052ff] text-white hover:bg-[#0046d5] active:scale-[0.98]"
                                 }`}
                         onClick={() => alert(`Signing in with ${email}`)}
                                >
                                Continue
                                </button>

                                <div className="flex items-center gap-4 my-2">
                                <div className="h-[1px] bg-white/10 flex-grow"></div>
                                <span className="text-gray-500 font-semibold text-xs">OR</span>
                                <div className="h-[1px] bg-white/10 flex-grow"></div>
                                </div>

                    {/* Social Logic Options */}
                   <div className="flex flex-col gap-3">

  <button className="w-full bg-[#1A1B1F] hover:bg-[#2C2D33] text-white py-4 rounded-full font-semibold text-base transition flex items-center justify-center gap-3 border border-white/10">
    <FaKey className="text-lg" />
    Sign in with passkey11
  </button>

  <button className="w-full bg-[#1A1B1F] hover:bg-[#2C2D33] text-white py-4 rounded-full font-semibold text-base transition flex items-center justify-center gap-3 border border-white/10">
    <FaGoogle className="text-lg" />
    Sign in with Google
  </button>

  <button className="w-full bg-[#1A1B1F] hover:bg-[#2C2D33] text-white py-4 rounded-full font-semibold text-base transition flex items-center justify-center gap-3 border border-white/10">
    <FaApple className="text-lg" />
    Sign in with Apple
  </button>

</div>

                    <p className="text-center text-gray-400 text-sm font-medium mt-4">
                        Don't have an account? <Link to="/signup" className="text-[#0052ff] hover:underline">Sign up</Link>
                    </p>
                </div>

                {/* Footer Links */}
                <div className="mt-16 text-center flex flex-col gap-4 text-xs font-medium text-gray-500 max-w-[320px]">
                    <p>
                        Not your device? Use a private window. See our <Link to="#" className="text-[#0052ff] hover:underline">Privacy Policy</Link> for more info.
                    </p>
                    <Link to="/" className="text-[#0052ff] hover:underline font-bold mt-4">
                        Cancel signing in
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Signin;
