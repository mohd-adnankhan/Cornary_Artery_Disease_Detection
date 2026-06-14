from flask import Flask, request, jsonify
from flask_cors import CORS

from tensorflow.keras.models import load_model
import pandas as pd

import numpy as np
import sqlite3
import joblib
from datetime import datetime

# ===============================
# FLASK APP
# ===============================

app = Flask(__name__)

CORS(app)

# ===============================
# LOAD MODEL
# ===============================

print("Loading ANN Model...")

model = load_model("../model/ann_model.h5")

print("ANN Model Loaded")

# ===============================
# LOAD SCALER
# ===============================

scaler = joblib.load("../model/scaler.pkl")

print("Scaler Loaded")

# ===============================
# DATABASE CONNECTION
# ===============================

conn = sqlite3.connect("patients.db", check_same_thread=False)

cursor = conn.cursor()

# ===============================
# CREATE TABLE
# ===============================

cursor.execute("""

CREATE TABLE IF NOT EXISTS patients (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    name TEXT,

    age INTEGER,

    sex INTEGER,

    cp INTEGER,

    trestbps INTEGER,

    chol INTEGER,

    fbs INTEGER,

    restecg INTEGER,

    thalach INTEGER,

    exang INTEGER,

    oldpeak REAL,

    slope INTEGER,

    ca INTEGER,

    thal INTEGER,

    prediction INTEGER,

    probability REAL,

    created_at TEXT

)

""")

conn.commit()

print("Database Connected")

# ===============================
# HOME ROUTE
# ===============================

@app.route("/")

def home():

    return "CAD Prediction Backend Running"

# ===============================
# PREDICTION ROUTE
# ===============================

@app.route("/predict", methods=["POST"])

def predict():

    try:

        data = request.json

        print("\nReceived Data:")
        print(data)

        # ===============================
        # EXTRACT FEATURES
        # ===============================

        features_df = pd.DataFrame([{
        "age": float(data["age"]),
        "sex": float(data["sex"]),
        "cp": float(data["cp"]),
    "trestbps": float(data["trestbps"]),
    "chol": float(data["chol"]),
    "fbs": float(data["fbs"]),
    "restecg": float(data["restecg"]),
    "thalach": float(data["thalach"]),
    "exang": float(data["exang"]),
    "oldpeak": float(data["oldpeak"]),
    "slope": float(data["slope"]),
    "ca": float(data["ca"]),
    "thal": float(data["thal"])
}])

        print("FEATURES:")
        print(features_df)

        features_scaled = scaler.transform(features_df)

        print("SCALED:")
        print(features_scaled)

        prediction_raw = model.predict(
            features_scaled,
            verbose=0
        )

        print("RAW PREDICTION:")
        print(prediction_raw)

        prediction_prob = float(
            prediction_raw.flatten()[0]
        )

        print("FINAL PROBABILITY:")
        print(prediction_prob)

        prediction = 0 if prediction_prob > 0.5 else 1

        # ===============================
        # SAVE TO DATABASE
        # ===============================

        cursor.execute("""

        INSERT INTO patients (

            name,
            age,
            sex,
            cp,
            trestbps,
            chol,
            fbs,
            restecg,
            thalach,
            exang,
            oldpeak,
            slope,
            ca,
            thal,
            prediction,
            probability,
            created_at

        )

        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)

        """, (

            data["name"],
            data["age"],
            data["sex"],
            data["cp"],
            data["trestbps"],
            data["chol"],
            data["fbs"],
            data["restecg"],
            data["thalach"],
            data["exang"],
            data["oldpeak"],
            data["slope"],
            data["ca"],
            data["thal"],
            int(prediction),
            float(prediction_prob),
            datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        ))

        conn.commit()

        # ===============================
        # RETURN RESPONSE
        # ===============================

        return jsonify({

            "prediction": int(prediction),

            "probability": prediction_prob

        })

    except Exception as e:

        return jsonify({

            "error": str(e)

        })

# ===============================
# HISTORY ROUTE
# ===============================

@app.route("/history", methods=["GET"])

def history():

    cursor.execute("""

    SELECT * FROM patients
    ORDER BY id DESC

    """)

    rows = cursor.fetchall()

    patients = []

    for row in rows:

        patients.append({

            "id": row[0],
            "name": row[1],
            "age": row[2],
            "prediction": row[15],
            "probability": row[16]

        })

    return jsonify(patients)

# ===============================
# DELETE ROUTE
# ===============================

@app.route("/delete/<int:id>", methods=["DELETE"])

def delete_patient(id):

    cursor.execute("""

    DELETE FROM patients
    WHERE id = ?

    """, (id,))

    conn.commit()

    return jsonify({

        "message": "Patient Deleted Successfully"

    })

# ===============================
# RUN SERVER
# ===============================

if __name__ == "__main__":

    app.run(debug=True)