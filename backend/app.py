import os
import re
import pandas as pd
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from scipy.sparse import csr_matrix, hstack
import xgboost as xgb
import joblib
import logging

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
CORS(app)

class PhishingDetector:
    def __init__(self):
        self.model = None
        self.tfidf = None
        self.is_trained = False
        self.load_model()

    def extract_features(self, url):
        """Extract manual features from URL"""
        return {
            'url_length': len(url),
            'num_dots': url.count('.'),
            'num_hyphens': url.count('-'),
            'num_at': url.count('@'),
            'has_https': int('https' in url.lower()),
            'has_ip': int(bool(re.search(r'\d+\.\d+\.\d+\.\d+', url))),
            'num_digits': sum(c.isdigit() for c in url),
            'num_params': url.count('='),
            'num_subdirs': url.count('/'),
            'has_login': int('login' in url.lower()),
            'has_paypal': int('paypal' in url.lower()),
            'has_bank': int('bank' in url.lower()),
        }

    def load_model(self):
        """Load pre-trained model and vectorizer"""
        try:
            if os.path.exists('models/phishing_model.joblib') and os.path.exists('models/tfidf_vectorizer.joblib'):
                self.model = joblib.load('models/phishing_model.joblib')
                self.tfidf = joblib.load('models/tfidf_vectorizer.joblib')
                self.is_trained = True
                logger.info("Model loaded successfully")
            else:
                logger.warning("No pre-trained model found. Creating dummy model for demo.")
                self.create_demo_model()
        except Exception as e:
            logger.error(f"Error loading model: {e}")
            self.create_demo_model()

    def create_demo_model(self):
        """Create a simple demo model for demonstration"""
        # Create simple demo data
        demo_urls = [
            'https://google.com',
            'https://github.com',
            'https://stackoverflow.com',
            'http://phish-site.com',
            'http://malware-site.xyz',
            'http://suspicious-bank-login.ru'
        ]
        demo_labels = [0, 0, 0, 1, 1, 1]  # 0 = safe, 1 = phishing
        
        # Create TF-IDF vectorizer
        self.tfidf = TfidfVectorizer(analyzer='char', ngram_range=(3, 5), max_features=1000)
        tfidf_features = self.tfidf.fit_transform(demo_urls)
        
        # Extract manual features
        manual_features = []
        for url in demo_urls:
            features = list(self.extract_features(url).values())
            manual_features.append(features)
        
        manual_features = np.array(manual_features)
        
        # Combine features
        X_combined = hstack([tfidf_features, csr_matrix(manual_features)])
        
        # Train simple model
        self.model = xgb.XGBClassifier(n_estimators=50, max_depth=3, random_state=42)
        self.model.fit(X_combined, demo_labels)
        
        self.is_trained = True
        logger.info("Demo model created successfully")

    def predict(self, url):
        """Predict if URL is phishing"""
        try:
            if not self.is_trained:
                return {'error': 'Model not trained'}

            # Extract manual features
            manual_features_dict = self.extract_features(url)
            manual_features_df = pd.DataFrame([manual_features_dict])
            manual_sparse = csr_matrix(manual_features_df.values)
            
            # Extract TF-IDF features
            tfidf_features = self.tfidf.transform([url])
            
            # Combine features
            X_combined = hstack([tfidf_features, manual_sparse])
            
            # Make prediction
            prediction = self.model.predict(X_combined)[0]
            probability = self.model.predict_proba(X_combined)[0]
            
            # Determine risk level and confidence
            phishing_prob = probability[1]
            is_safe = prediction == 0
            confidence = max(probability)
            
            if phishing_prob >= 0.8:
                risk_level = 'high'
            elif phishing_prob >= 0.5:
                risk_level = 'medium'
            else:
                risk_level = 'low'

            return {
                'is_safe': bool(is_safe),
                'confidence': float(confidence),
                'risk_level': risk_level,
                'phishing_probability': float(phishing_prob),
                'features': manual_features_dict
            }

        except Exception as e:
            logger.error(f"Prediction error: {e}")
            return {'error': str(e)}

# Initialize detector
detector = PhishingDetector()

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': detector.is_trained
    })

@app.route('/api/check-url', methods=['POST'])
def check_url():
    try:
        data = request.get_json()
        
        if not data or 'url' not in data:
            return jsonify({'error': 'URL is required'}), 400
        
        url = data['url'].strip()
        
        if not url:
            return jsonify({'error': 'URL cannot be empty'}), 400
        
        # Add protocol if missing
        if not url.startswith(('http://', 'https://')):
            url = 'http://' + url
        
        # Make prediction
        result = detector.predict(url)
        
        if 'error' in result:
            return jsonify(result), 500
        
        return jsonify({
            'url': url,
            'is_safe': result['is_safe'],
            'confidence': result['confidence'],
            'risk_level': result['risk_level'],
            'phishing_probability': result['phishing_probability'],
            'features': result['features'],
            'timestamp': pd.Timestamp.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"API error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/batch-check', methods=['POST'])
def batch_check_urls():
    try:
        data = request.get_json()
        
        if not data or 'urls' not in data:
            return jsonify({'error': 'URLs list is required'}), 400
        
        urls = data['urls']
        
        if not isinstance(urls, list) or len(urls) == 0:
            return jsonify({'error': 'URLs must be a non-empty list'}), 400
        
        if len(urls) > 100:  # Limit batch size
            return jsonify({'error': 'Maximum 100 URLs per batch'}), 400
        
        results = []
        
        for url in urls:
            url = url.strip()
            if not url.startswith(('http://', 'https://')):
                url = 'http://' + url
            
            result = detector.predict(url)
            results.append({
                'url': url,
                'result': result
            })
        
        return jsonify({
            'results': results,
            'timestamp': pd.Timestamp.now().isoformat()
        })
        
    except Exception as e:
        logger.error(f"Batch API error: {e}")
        return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    # Create models directory if it doesn't exist
    os.makedirs('models', exist_ok=True)
    
    # Run the Flask app
    app.run(debug=True, host='0.0.0.0', port=5000)