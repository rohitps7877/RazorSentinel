import pandas as pd
import random

from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, classification_report
import joblib


# ==========================================
# 1. GENERATE TRAINING DATA
# ==========================================

random.seed(42)

data = []


for i in range(3000):

    amount = random.randint(100, 200000)

    hour = random.randint(0, 23)

    new_device = random.randint(0, 1)

    location_changed = random.randint(0, 1)

    transactions_last_hour = random.randint(0, 10)

    average_amount = random.randint(500, 50000)

    network_score = random.randint(0, 25)


    # ==========================================
    # CREATE FRAUD PATTERN
    # ==========================================

    fraud_score = 0


    # Large transaction
    if amount > 100000:
        fraud_score += 2

    elif amount > 50000:
        fraud_score += 1


    # Unusual hour
    if hour < 6 or hour > 23:
        fraud_score += 2


    # New device
    if new_device == 1:
        fraud_score += 2


    # Location changed
    if location_changed == 1:
        fraud_score += 2


    # High velocity
    if transactions_last_hour >= 5:
        fraud_score += 2


    # Amount much higher than normal
    if amount > average_amount * 3:
        fraud_score += 2


    # Network risk
    if network_score >= 15:
        fraud_score += 2


    # Random noise
    if random.random() < 0.08:
        fraud_score += random.choice([-2, 2])


    # Fraud label
    fraud = 1 if fraud_score >= 5 else 0


    data.append([
        amount,
        hour,
        new_device,
        location_changed,
        transactions_last_hour,
        average_amount,
        network_score,
        fraud
    ])


# ==========================================
# 2. CREATE DATAFRAME
# ==========================================

columns = [
    "amount",
    "hour",
    "new_device",
    "location_changed",
    "transactions_last_hour",
    "average_amount",
    "network_score",
    "fraud"
]


df = pd.DataFrame(data, columns=columns)


# Save dataset

df.to_csv("dataset.csv", index=False)

print("Dataset created successfully.")
print("Total records:", len(df))


# ==========================================
# 3. FEATURES AND TARGET
# ==========================================

X = df[
    [
        "amount",
        "hour",
        "new_device",
        "location_changed",
        "transactions_last_hour",
        "average_amount",
        "network_score"
    ]
]

y = df["fraud"]


# ==========================================
# 4. TRAIN / TEST SPLIT
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42,
    stratify=y
)


# ==========================================
# 5. TRAIN RANDOM FOREST
# ==========================================

model = RandomForestClassifier(
    n_estimators=150,
    max_depth=10,
    random_state=42
)


model.fit(X_train, y_train)


# ==========================================
# 6. TEST MODEL
# ==========================================

predictions = model.predict(X_test)

accuracy = accuracy_score(
    y_test,
    predictions
)


print("\n==============================")
print("MODEL PERFORMANCE")
print("==============================")

print("Accuracy:", round(accuracy * 100, 2), "%")

print("\nClassification Report:")

print(
    classification_report(
        y_test,
        predictions
    )
)


# ==========================================
# 7. SAVE MODEL
# ==========================================

joblib.dump(
    model,
    "fraud_model.pkl"
)


print("\n==============================")
print("MODEL SAVED")
print("==============================")

print("fraud_model.pkl created successfully.")