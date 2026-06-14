import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    accuracy_score,
    confusion_matrix,
    classification_report
)

from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Dropout
from tensorflow.keras.callbacks import EarlyStopping

import joblib

# ===============================
# LOAD DATASET
# ===============================

print("Loading Dataset...")

data = pd.read_csv("heart.csv")

print(data.head())

# ===============================
# DATASET INFORMATION
# ===============================

print("\nDataset Shape:")
print(data.shape)

print("\nDataset Columns:")
print(data.columns)

print("\nMissing Values:")
print(data.isnull().sum())

print("\nDataset Description:")
print(data.describe())

# ===============================
# FEATURES AND TARGET
# ===============================

X = data.drop("target", axis=1)
y = data["target"]

# ===============================
# FEATURE SCALING
# ===============================

print("\nScaling Dataset...")

scaler = StandardScaler()

X_scaled = scaler.fit_transform(X)

# Save scaler
joblib.dump(scaler, "scaler.pkl")

print("Scaler Saved Successfully")

# ===============================
# TRAIN TEST SPLIT
# ===============================

X_train, X_test, y_train, y_test = train_test_split(
    X_scaled,
    y,
    test_size=0.2,
    random_state=42
)

print("\nTraining Shape:", X_train.shape)
print("Testing Shape:", X_test.shape)

# ===============================
# BUILD ANN MODEL
# ===============================

print("\nBuilding ANN Model...")

model = Sequential()

# Input Layer + Hidden Layer 1
model.add(Dense(
    units=32,
    activation='relu',
    input_shape=(13,)
))

# Dropout
model.add(Dropout(0.2))

# Hidden Layer 2
model.add(Dense(
    units=16,
    activation='relu'
))

# Dropout
model.add(Dropout(0.2))

# Hidden Layer 3
model.add(Dense(
    units=8,
    activation='relu'
))

# Output Layer
model.add(Dense(
    units=1,
    activation='sigmoid'
))

# ===============================
# COMPILE MODEL
# ===============================

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy']
)

print("\nModel Compiled Successfully")

# ===============================
# EARLY STOPPING
# ===============================

early_stop = EarlyStopping(
    monitor='val_loss',
    patience=10,
    restore_best_weights=True
)

# ===============================
# TRAIN MODEL
# ===============================

print("\nTraining ANN Model...")

history = model.fit(
    X_train,
    y_train,
    validation_data=(X_test, y_test),
    epochs=100,
    batch_size=16,
    callbacks=[early_stop]
)

# ===============================
# SAVE MODEL
# ===============================

model.save("ann_model.h5")

print("\nANN Model Saved Successfully")

# ===============================
# MODEL EVALUATION
# ===============================

print("\nEvaluating Model...")

loss, accuracy = model.evaluate(X_test, y_test)

print(f"\nModel Accuracy: {accuracy * 100:.2f}%")

# ===============================
# PREDICTIONS
# ===============================

y_pred_prob = model.predict(X_test)

y_pred = (y_pred_prob > 0.5).astype(int)

# ===============================
# ACCURACY SCORE
# ===============================

acc = accuracy_score(y_test, y_pred)

print(f"\nAccuracy Score: {acc * 100:.2f}%")

# ===============================
# CONFUSION MATRIX
# ===============================

cm = confusion_matrix(y_test, y_pred)

print("\nConfusion Matrix:")
print(cm)
print(X.columns.tolist())

# ===============================
# CLASSIFICATION REPORT
# ===============================

print("\nClassification Report:")
print(classification_report(y_test, y_pred))

# ===============================
# PLOT ACCURACY GRAPH
# ===============================

plt.plot(history.history['accuracy'])
plt.plot(history.history['val_accuracy'])

plt.title('Model Accuracy')
plt.xlabel('Epoch')
plt.ylabel('Accuracy')

plt.legend(['Train', 'Validation'])

plt.show()

# ===============================
# PLOT LOSS GRAPH
# ===============================

plt.plot(history.history['loss'])
plt.plot(history.history['val_loss'])

plt.title('Model Loss')
plt.xlabel('Epoch')
plt.ylabel('Loss')

plt.legend(['Train', 'Validation'])

plt.show()

print("\nTraining Completed Successfully")