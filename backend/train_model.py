#!/usr/bin/env python3
"""
Training script for the phishing detection model
This script trains the model using the provided CSV data and saves it for the Flask API
"""

import pandas as pd
import numpy as np
import re
import joblib
import os
from sklearn.model_selection import train_test_split
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics import accuracy_score, classification_report
from scipy.sparse import csr_matrix, hstack
import xgboost as xgb

def extract_features(url):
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

def train_model():
    print("Loading dataset...")
    
    # Load the CSV file
    try:
        df = pd.read_csv('../updated_synthetic_urls_dataset.csv')
        print(f"Dataset loaded: {len(df)} samples")
    except FileNotFoundError:
        print("Dataset file not found. Using demo data...")
        # Create demo dataset
        demo_data = {
            'URL': [
                'https://google.com',
                'https://github.com',
                'https://stackoverflow.com',
                'https://microsoft.com',
                'https://apple.com',
                'http://phish-site.com',
                'http://malware-site.xyz',
                'http://suspicious-bank-login.ru',
                'http://paypal-fake-security.tk',
                'http://amazon-update-account.ml'
            ],
            'Label': ['safe', 'safe', 'safe', 'safe', 'safe', 'unsafe', 'unsafe', 'unsafe', 'unsafe', 'unsafe']
        }
        df = pd.DataFrame(demo_data)
        print(f"Demo dataset created: {len(df)} samples")
    
    # Convert labels to binary
    df['Label'] = df['Label'].map({'safe': 0, 'unsafe': 1})
    
    print("Extracting features...")
    
    # Extract manual features
    manual_features_list = []
    for url in df['URL']:
        features = extract_features(url)
        manual_features_list.append(list(features.values()))
    
    manual_features_df = pd.DataFrame(manual_features_list, columns=list(extract_features(df['URL'].iloc[0]).keys()))
    
    # TF-IDF features
    tfidf = TfidfVectorizer(analyzer='char', ngram_range=(3, 5), max_features=1000)
    tfidf_features = tfidf.fit_transform(df['URL'])
    
    # Combine features
    manual_sparse = csr_matrix(manual_features_df.values)
    X_combined = hstack([tfidf_features, manual_sparse])
    y = df['Label'].values
    
    print("Splitting data...")
    X_train, X_test, y_train, y_test = train_test_split(
        X_combined, y, test_size=0.2, random_state=42, stratify=y
    )
    
    print("Training model...")
    model = xgb.XGBClassifier(
        n_estimators=250,
        max_depth=7,
        scale_pos_weight=3,
        eval_metric='logloss',
        random_state=42
    )
    
    model.fit(X_train, y_train)
    
    # Evaluate
    y_pred = model.predict(X_test)
    accuracy = accuracy_score(y_test, y_pred)
    
    print(f"Model trained successfully!")
    print(f"Test accuracy: {accuracy:.4f}")
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred, target_names=['Safe', 'Unsafe']))
    
    # Create models directory
    os.makedirs('models', exist_ok=True)
    
    # Save model and vectorizer
    print("Saving model...")
    joblib.dump(model, 'models/phishing_model.joblib')
    joblib.dump(tfidf, 'models/tfidf_vectorizer.joblib')
    
    print("Model saved successfully!")
    print("Files created:")
    print("- models/phishing_model.joblib")
    print("- models/tfidf_vectorizer.joblib")
    
    return model, tfidf

if __name__ == "__main__":
    train_model()