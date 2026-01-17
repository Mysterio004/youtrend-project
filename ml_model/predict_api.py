from flask import Flask, request, jsonify
import joblib
import numpy as np
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load trained model and scaler
model = joblib.load("ml_model/xgboost_model.pkl")
scaler = joblib.load("ml_model/scaler.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json()

        views = float(data.get("views", 0))
        likes = float(data.get("likes", 0))
        comments = float(data.get("comments", 0))
        duration = float(data.get("duration", 0))

        X = np.array([[views, likes, comments, duration]])
        X_scaled = scaler.transform(X)

        prob = model.predict_proba(X_scaled)[0][1]
        result = {
            "trending_probability": round(float(prob) * 100, 2)
        }

        return jsonify(result)

    except Exception as e:
        return jsonify({"error": str(e)})

if __name__ == "__main__":
    app.run(port=5001, debug=True)
