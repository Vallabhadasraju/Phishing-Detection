import React from 'react';
import { CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

interface SuccessProps {
  username: string;
  onProceed: () => void;
  onBackToLogin: () => void;
}

const Success: React.FC<SuccessProps> = ({ username, onProceed, onBackToLogin }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
          {/* Success Icon */}
          <div className="mx-auto w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
            <CheckCircle className="w-12 h-12 text-green-600" />
          </div>

          {/* Success Message */}
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Hello! Welcome {username}
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Login successful! You can now access the phishing detection system.
          </p>

          {/* Action Buttons */}
          <div className="space-y-4">
            <button
              onClick={onProceed}
              className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              Proceed to Phishing Detector
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onBackToLogin}
              className="w-full py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back to Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Success;