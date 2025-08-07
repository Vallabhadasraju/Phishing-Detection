import React, { useState } from 'react';
import { Search, Shield, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import axios from 'axios';

interface UrlResult {
  url: string;
  is_safe: boolean;
  confidence: number;
  risk_level: 'low' | 'medium' | 'high';
  features: any;
}

const UrlChecker: React.FC = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState<UrlResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post('http://localhost:5000/api/check-url', { url: url.trim() });
      setResult(response.data);
    } catch (err) {
      setError('Failed to analyze URL. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const getRiskIcon = (riskLevel: string, isLoading: boolean) => {
    if (isLoading) return <Clock className="w-6 h-6 animate-spin" />;
    switch (riskLevel) {
      case 'high': return <AlertTriangle className="w-6 h-6" />;
      case 'medium': return <Shield className="w-6 h-6" />;
      default: return <CheckCircle className="w-6 h-6" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">URL Security Checker</h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Enter a URL or domain to check for potential phishing threats using our advanced machine learning algorithms.
        </p>
      </div>

      {/* URL Input Form */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Enter URL or domain (e.g., example.com)"
                className="w-full pl-12 pr-4 py-4 text-lg border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                disabled={isLoading}
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !url.trim()}
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 text-white font-semibold rounded-xl transition-colors flex items-center gap-2"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                'Check URL'
              )}
            </button>
          </div>
        </form>

        {/* Error Message */}
        {error && (
          <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-600 font-medium">{error}</p>
          </div>
        )}

        {/* Results */}
        {(result || isLoading) && (
          <div className="mt-8 p-6 border rounded-xl">
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-full ${isLoading ? 'bg-gray-100' : result?.is_safe ? 'bg-green-100' : 'bg-red-100'}`}>
                {getRiskIcon(result?.risk_level || 'low', isLoading)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold">
                    {isLoading ? 'Analyzing...' : result?.is_safe ? 'URL appears safe' : 'Potential threat detected'}
                  </h3>
                  {!isLoading && result && (
                    <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getRiskColor(result.risk_level)}`}>
                      {result.risk_level.toUpperCase()} RISK
                    </span>
                  )}
                </div>
                
                {isLoading ? (
                  <p className="text-gray-600">Please wait while we analyze the URL for potential threats...</p>
                ) : result && (
                  <div className="space-y-3">
                    <p className="text-gray-600">
                      URL: <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{result.url}</span>
                    </p>
                    <p className="text-gray-600">
                      Confidence Score: <span className="font-semibold">{(result.confidence * 100).toFixed(1)}%</span>
                    </p>
                    
                    {/* Additional Details */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 p-4 bg-gray-50 rounded-lg">
                      <div className="text-center">
                        <p className="text-sm text-gray-500">URL Length</p>
                        <p className="font-semibold">{result.features.url_length} chars</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500">HTTPS</p>
                        <p className="font-semibold">{result.features.has_https ? 'Yes' : 'No'}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm text-gray-500">Domain Age</p>
                        <p className="font-semibold">{result.features.domain_age} years</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Sample URLs for Testing */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Try these sample URLs:</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[
            { url: 'https://google.com', label: 'Safe URL', type: 'safe' },
            { url: 'http://paypal-phish-site.com', label: 'Suspicious URL', type: 'danger' },
            { url: 'https://github.com', label: 'Safe URL', type: 'safe' },
            { url: 'http://malware-site.suspicious.com', label: 'Malicious URL', type: 'danger' }
          ].map((sample, index) => (
            <button
              key={index}
              onClick={() => setUrl(sample.url)}
              className={`p-3 text-left rounded-lg border-2 transition-all hover:shadow-md ${
                sample.type === 'safe' 
                  ? 'border-green-200 bg-green-50 hover:border-green-300' 
                  : 'border-red-200 bg-red-50 hover:border-red-300'
              }`}
            >
              <p className="font-medium text-gray-900">{sample.url}</p>
              <p className={`text-sm ${sample.type === 'safe' ? 'text-green-600' : 'text-red-600'}`}>
                {sample.label}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UrlChecker;