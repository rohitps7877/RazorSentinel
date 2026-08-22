import sys
import json
import joblib
import pandas as pd
import os


# ==========================================
# LOAD MODEL
# ==========================================

model_path = os.path.join(
    os.path.dirname(os.path.abspath(__file__)),
    "fraud_model.pkl"
)

model = joblib.load(model_path)


# ==========================================
# GET INPUT
# ==========================================

amount = float(sys.argv[1])
hour = int(sys.argv[2])
new_device = int(sys.argv[3])
location_changed = int(sys.argv[4])
transactions_last_hour = int(sys.argv[5])
average_amount = float(sys.argv[6])
network_score = int(sys.argv[7])


# ==========================================
# CREATE DATAFRAME
# ==========================================

features = pd.DataFrame([
    {
        "amount": amount,
        "hour": hour,
        "new_device": new_device,
        "location_changed": location_changed,
        "transactions_last_hour": transactions_last_hour,
        "average_amount": average_amount,
        "network_score": network_score
    }
])


# ==========================================
# PREDICT
# ==========================================

prediction = model.predict(features)[0]

probability = model.predict_proba(features)[0][1]


# ==========================================
# RETURN JSON
# ==========================================

result = {
    "fraud": int(prediction),
    "fraudProbability": round(float(probability), 4)
}


print(json.dumps(result))