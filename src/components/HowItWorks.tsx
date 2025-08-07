import React from 'react';
import { Search, AlertTriangle, Shield, Brain, Database, Zap } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    {
      icon: <Search className="w-8 h-8 text-blue-600" />,
      title: 'URL Analysis',
      description: 'We analyze the URL structure and content for suspicious patterns, including domain reputation, URL length, and special characters.',
      color: 'blue'
    },
    {
      icon: <AlertTriangle className="w-8 h-8 text-yellow-600" />,
      title: 'Threat Detection',
      description: 'Advanced algorithms identify potential phishing indicators using machine learning models trained on millions of URLs.',
      color: 'yellow'
    },
    {
      icon: <Shield className="w-8 h-8 text-green-600" />,
      title: 'Safety Report',
      description: 'Get detailed security assessment and recommendations based on our comprehensive analysis.',
      color: 'green'
    }
  ];

  const features = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: 'Machine Learning',
      description: 'XGBoost classifier with 92%+ accuracy trained on extensive phishing datasets'
    },
    {
      icon: <Database className="w-6 h-6" />,
      title: 'Feature Analysis',
      description: 'Over 12 URL features analyzed including length, HTTPS usage, domain patterns'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Real-time Detection',
      description: 'Instant threat assessment with confidence scoring and risk categorization'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">How Our Phishing Detector Works</h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Our advanced phishing detection system uses cutting-edge machine learning algorithms to identify malicious URLs and protect users from cyber threats.
        </p>
      </div>

      {/* Main Process Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {steps.map((step, index) => (
          <div key={index} className="bg-white rounded-2xl shadow-lg p-8 text-center">
            <div className={`w-16 h-16 bg-${step.color}-100 rounded-full flex items-center justify-center mx-auto mb-6`}>
              {step.icon}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
            <p className="text-gray-600 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>

      {/* Technical Features */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Technical Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center flex-shrink-0">
                {feature.icon}
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Model Performance */}
      <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Model Performance</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div className="bg-white rounded-xl p-6">
            <div className="text-3xl font-bold text-indigo-600 mb-2">92.4%</div>
            <div className="text-gray-600 font-medium">Accuracy</div>
          </div>
          <div className="bg-white rounded-xl p-6">
            <div className="text-3xl font-bold text-green-600 mb-2">91%</div>
            <div className="text-gray-600 font-medium">Precision</div>
          </div>
          <div className="bg-white rounded-xl p-6">
            <div className="text-3xl font-bold text-blue-600 mb-2">99%</div>
            <div className="text-gray-600 font-medium">Recall</div>
          </div>
          <div className="bg-white rounded-xl p-6">
            <div className="text-3xl font-bold text-purple-600 mb-2">95%</div>
            <div className="text-gray-600 font-medium">F1-Score</div>
          </div>
        </div>
      </div>

      {/* Algorithm Details */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Detection Algorithm</h2>
        <div className="space-y-6">
          <div className="border-l-4 border-indigo-500 pl-6">
            <h3 className="font-semibold text-gray-900 mb-2">Feature Extraction</h3>
            <p className="text-gray-600">
              We extract 12+ key features from each URL including length, number of dots and hyphens, 
              presence of HTTPS, IP addresses, suspicious keywords like 'login', 'paypal', 'bank', and more.
            </p>
          </div>
          
          <div className="border-l-4 border-green-500 pl-6">
            <h3 className="font-semibold text-gray-900 mb-2">TF-IDF Vectorization</h3>
            <p className="text-gray-600">
              Character-level n-grams (3-5) are used to capture URL patterns and suspicious character 
              sequences commonly found in phishing URLs.
            </p>
          </div>
          
          <div className="border-l-4 border-yellow-500 pl-6">
            <h3 className="font-semibold text-gray-900 mb-2">XGBoost Classification</h3>
            <p className="text-gray-600">
              A robust XGBoost model with 250 estimators and optimized hyperparameters provides 
              the final classification with confidence scoring.
            </p>
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-8 text-center">
        <AlertTriangle className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-900 mb-2">Security Notice</h3>
        <p className="text-gray-700 max-w-2xl mx-auto">
          While our system provides highly accurate detection, always exercise caution when visiting unfamiliar websites. 
          Verify the authenticity of sensitive sites through official channels and never enter personal information on suspicious pages.
        </p>
      </div>
    </div>
  );
};

export default HowItWorks;