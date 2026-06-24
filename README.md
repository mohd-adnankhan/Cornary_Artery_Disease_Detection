# ❤️ Coronary Artery Disease Detection using Artificial Neural Networks

## 📖 Overview

Coronary Artery Disease (CAD) is one of the leading causes of cardiovascular complications worldwide. This project uses an Artificial Neural Network (ANN) model to predict the likelihood of Coronary Artery Disease based on patient medical data.

The system helps identify potential CAD cases at an early stage, supporting faster and more informed healthcare decisions.

---

## 🎯 Objective

To build a machine learning-based prediction system capable of classifying patients as having Coronary Artery Disease or not using clinical and health-related attributes.

---

## 🚀 Key Features

- Data preprocessing and cleaning
- Feature scaling using StandardScaler
- ANN-based classification model
- Model persistence using Joblib and H5 files
- Prediction API backend
- Patient data prediction support
- 90% prediction accuracy

---

## 🛠️ Tech Stack

- Python
- TensorFlow / Keras
- Scikit-Learn
- Pandas
- NumPy
- Joblib
- Flask

---

## 📂 Project Structure

```text
Coronary_Artery_Disease_Detection/
│
├── backend/
│   ├── app.py
│   ├── model.pkl
│   └── patients.csv
│
├── model/
│   ├── ann_model.h5
│   ├── heart.csv
│   ├── heart_model.pkl
│   ├── scaler.pkl
│   └── train.py
│
└── README.md
```

---

## 🧠 Model Architecture

The ANN model consists of:

- Input Layer
- Dense Hidden Layers
- Dropout Layers
- Output Layer (Binary Classification)

Activation Functions:
- ReLU
- Sigmoid

Loss Function:
- Binary Crossentropy

Optimizer:
- Adam

---

## 📊 Model Performance

| Metric | Value |
|----------|----------|
| Accuracy | 90% |
| Model Type | Artificial Neural Network |
| Problem Type | Binary Classification |

The trained model achieved approximately **90% accuracy** on the test dataset.

---

## 📋 Dataset

The dataset contains patient health information such as:

- Age
- Sex
- Chest Pain Type
- Resting Blood Pressure
- Cholesterol
- Fasting Blood Sugar
- Resting ECG
- Maximum Heart Rate
- Exercise Induced Angina
- ST Depression
- Other clinical indicators

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/mohd-adnankhan/Coronary_Artery_Disease_Detection.git
```

Move into project directory:

```bash
cd Coronary_Artery_Disease_Detection
```

Install dependencies:

```bash
pip install -r requirements.txt
```

---

## ▶️ Run the Project

Start the backend:

```bash
python backend/app.py
```

Train the model:

```bash
python model/train.py
```

---

## 🔮 Future Improvements

- Deploy using Flask/Streamlit
- Add explainable AI features
- Improve accuracy through hyperparameter tuning
- Integrate real-time patient data
- Cloud deployment

---

## 👨‍💻 Author

**Mohd Adnan Khan**

GitHub:
https://github.com/mohd-adnankhan

---

⭐ If you find this project useful, please consider starring the repository.
