import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import accuracy_score
from xgboost import XGBClassifier
import joblib
import os

# ✅ Create a simulated dataset (no CSV file needed)
print("⚙️ Generating simulated dataset...")
data = pd.DataFrame({
    "views": np.random.randint(1000, 1000000, 500),
    "likes": np.random.randint(100, 50000, 500),
    "comments": np.random.randint(10, 10000, 500),
    "duration": np.random.randint(30, 1000, 500),
    "trending": np.random.randint(0, 2, 500)
})

X = data[["views", "likes", "comments", "duration"]]
y = data["trending"]

# Scale features
scaler = StandardScaler()
X_scaled = scaler.fit_transform(X)

# Split data
X_train, X_test, y_train, y_test = train_test_split(X_scaled, y, test_size=0.2, random_state=42)

# Train XGBoost model
print("🚀 Training XGBoost model...")
model = XGBClassifier(use_label_encoder=False, eval_metric="logloss")
model.fit(X_train, y_train)

# Evaluate
preds = model.predict(X_test)
acc = accuracy_score(y_test, preds)
print(f"✅ Model trained successfully! Accuracy: {acc*100:.2f}%")

# Save model and scaler
os.makedirs("ml_model", exist_ok=True)
joblib.dump(model, "ml_model/xgboost_model.pkl")
joblib.dump(scaler, "ml_model/scaler.pkl")

print("📁 Model and scaler saved in 'ml_model/' folder.")
