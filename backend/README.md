# Phishing Detection Backend

This is the Python Flask backend for the Phishing Detection System.

## Setup

1. **Install Python 3.8+**

2. **Install Dependencies**
```bash
pip install -r requirements.txt
```

3. **Train the Model (Optional)**
```bash
python train_model.py
```

4. **Run the Server**
```bash
python app.py
```

The server will run on `http://localhost:5000`

## API Endpoints

### Health Check
- **GET** `/api/health`
- Returns server health status

### Check Single URL
- **POST** `/api/check-url`
- Body: `{"url": "https://example.com"}`
- Returns phishing analysis results

### Batch Check URLs
- **POST** `/api/batch-check`
- Body: `{"urls": ["https://example.com", "http://suspicious-site.com"]}`
- Returns analysis for multiple URLs (max 100)

## Response Format

```json
{
  "url": "https://example.com",
  "is_safe": true,
  "confidence": 0.95,
  "risk_level": "low",
  "phishing_probability": 0.05,
  "features": {
    "url_length": 20,
    "has_https": 1,
    "num_dots": 2,
    ...
  },
  "timestamp": "2024-01-01T12:00:00"
}
```

## Model Details

- **Algorithm**: XGBoost Classifier
- **Features**: 12+ manual features + TF-IDF character n-grams
- **Accuracy**: ~92% on test data
- **Training Data**: Synthetic phishing URLs dataset

## Files

- `app.py`: Main Flask application
- `train_model.py`: Model training script
- `requirements.txt`: Python dependencies
- `models/`: Directory for saved models