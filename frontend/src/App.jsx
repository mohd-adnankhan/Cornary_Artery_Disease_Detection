import { useState } from "react";
import axios from "axios";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";




function App() {

  const inputStyle = {
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    outline: "none",
    fontSize: "14px",
    background: "#f8fafc"
  };

  const labelStyle = {
    position: "absolute",
    top: "-10px",
    left: "10px",
    background: "white",
    padding: "0 5px",
    fontSize: "12px",
    color: "#64748b"
  };
  const [form, setForm] = useState({
  name: "",
  age: 0,
  sex: 0,
  cp: 0,
  trestbps: 0,
  chol: 0,
  fbs: 0,
  restecg: 0,
  thalach: 0,
  exang: 0,
  oldpeak: 0,
  slope: 0,
  ca: 0,
  thal: 0
});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [errors, setErrors] = useState({});
  const [activePage, setActivePage] =
    useState("dashboard");

  const handleChange = (e) => {
  const { name, value } = e.target;

  setForm({
    ...form,
    [name]: name === "name"
      ? value
      : Number(value)
  });
};
  const deletePatient = async (id) => {
    await axios.delete(`http://127.0.0.1:5000/delete/${id}`);
    fetchHistory(); // refresh table
  };
  const validateInputs = () => {
    let newErrors = {};

    if (!form.name.trim())
      newErrors.name = "Name is required";

    if (!form.age || form.age < 1 || form.age > 120)
      newErrors.age = "Age must be 1–120";

    if (![0, 1].includes(Number(form.sex)))
      newErrors.sex = "Select valid sex";

    if (form.cp < 0 || form.cp > 3)
      newErrors.cp = "CP must be 0–3";

    if (form.trestbps < 80 || form.trestbps > 200)
      newErrors.trestbps = "BP must be 80–200";

    if (form.chol < 100 || form.chol > 600)
      newErrors.chol = "Cholesterol must be 100–600";

    if (form.fbs < 0 || form.fbs > 1)
      newErrors.fbs = "Sugar must be 0–1";

    if (form.restecg < 0 || form.restecg > 2)
      newErrors.restecg = "ECG must be 0–2";

    if (form.thalach < 60 || form.thalach > 220)
      newErrors.thalach = "Heart rate must be 60–220";

    if (form.exang < 0 || form.exang > 1)
      newErrors.exang = "Exang must be 0/1";

    if (form.oldpeak < 0 || form.oldpeak > 6)
      newErrors.oldpeak = "Old Peak must be 0-6";

    if (form.slope < 0 || form.slope > 2)
      newErrors.slope = "Slope must be 0–2";

    if (form.ca < 0 || form.ca > 3)
      newErrors.ca = "CA must be 0–3";

    if (form.thal < 1 || form.thal > 3)
      newErrors.thal = "Thal must be 1–3";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };
  const handleSubmit = async () => {
    if (!validateInputs()) return;
    if (Object.values(form).some(v => v === "")) {
      alert("Fill all fields");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post("http://127.0.0.1:5000/predict", form);
      setResult(res.data);
      fetchHistory();
    } catch {
      alert("Backend not connected!");
    }
    setLoading(false);
  };
  const generatePDF = () => {

    const report =
      document.getElementById(
        "medical-report"
      ).innerHTML;

    const win =
      window.open("", "", "width=900,height=700");

    win.document.write(`

    <html>

      <head>

        <title>Medical Report</title>

        <style>

          body{
            font-family: Arial;
            padding: 30px;
            background: white;
          }

          table{
            width:100%;
            border-collapse:collapse;
          }

          td,th{
            border:1px solid #ddd;
            padding:10px;
          }

          h1{
            color:#2563eb;
          }

          h2,h3{
            color:#111827;
          }

          ul{
            line-height:1.8;
          }

        </style>

      </head>

      <body>

        ${report}

      </body>

    </html>

  `);

    win.document.close();

    win.focus();

    win.print();

  };
  const fetchHistory = async () => {
    const res = await axios.get("http://127.0.0.1:5000/history");
    setHistory(res.data);
  };

  const probability = result
    ?Number( 1-(result.probability))* 100
    : 0;

  let riskColor = "green";
  let riskText = "Low Risk";

  if (probability >= 70) {
    riskColor = "red";
    riskText = "High Risk";
  }
  else if (probability >= 35) {
    riskColor = "orange";
    riskText = "Moderate Risk";
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "Arial" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "220px",
        background: "#1e293b",
        color: "white",
        padding: "20px",
        position: "fixed",
        top: 0,
        left: 0,
        height: "100vh",
        overflowY: "auto"
      }}>
        <h2>❤️ HealthAI</h2>
        <p
          onClick={() => setActivePage("dashboard")}
          style={{
            cursor: "pointer",
            padding: "12px",
            borderRadius: "12px",
            background:
              activePage === "dashboard"
                ? "rgba(255,255,255,0.15)"
                : "transparent"
          }}
        >
          📊 Dashboard
        </p>

        <p
          onClick={() => setActivePage("patients")}
          style={{
            cursor: "pointer",
            padding: "12px",
            borderRadius: "12px",
            background:
              activePage === "patients"
                ? "rgba(255,255,255,0.15)"
                : "transparent"
          }}
        >
          👨‍⚕️ Patients
        </p>

        <p
          onClick={() => setActivePage("reports")}
          style={{
            cursor: "pointer",
            padding: "12px",
            borderRadius: "12px",
            background:
              activePage === "reports"
                ? "rgba(255,255,255,0.15)"
                : "transparent"
          }}
        >
          📑 Reports
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div style={{
        flex: 1,
        padding: "30px",
        marginLeft: "240px",
        background: "#f8fafc",
        minHeight: "100vh"
      }}>
        {activePage === "dashboard" && (
          <>

            <h1 style={{ marginBottom: "20px" }}>
              🩺 CAD Prediction System
            </h1>

            {/* FORM */}
            <div style={{
              background: "white",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
              marginBottom: "25px"
            }}>
              <h3>Patient Information</h3>

              <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, 1fr)",
                gap: "20px"
              }}>
                <div style={{ position: "relative" }}>
                  <input name="name" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Patient Name</label>
                  {errors.name && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="age" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Age</label>
                  {errors.age && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.age}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="sex" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Sex (0=F,1=M)</label>
                  {errors.sex && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.sex}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="cp" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Chest Pain Type (0-3)</label>
                  {errors.cp && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.cp}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="trestbps" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Blood Pressure</label>
                  {errors.trestbps && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.trestbps}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="chol" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Cholesterol</label>
                  {errors.chol && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.chol}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="fbs" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Fasting Blood Sugar (0/1)</label>
                  {errors.fbs && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.fbs}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="restecg" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Rest ECG (0-2)</label>
                  {errors.restecg && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.restecg}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="thalach" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Max Heart Rate</label>
                  {errors.thalach && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.thalach}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="exang" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Exercise Angina (0/1)</label>
                  {errors.exang && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.exang}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="oldpeak" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Oldpeak</label>
                  {errors.oldpeak && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.oldpeak}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="slope" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Slope (0-2)</label>
                  {errors.slope && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.slope}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="ca" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>CA (0-3)</label>
                  {errors.ca && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.ca}
                    </p>
                  )}
                </div>

                <div style={{ position: "relative" }}>
                  <input name="thal" onChange={handleChange} style={inputStyle} />
                  <label style={labelStyle}>Thal (1-3)</label>
                  {errors.thal && (
                    <p style={{ color: "red", fontSize: "12px" }}>
                      {errors.thal}
                    </p>
                  )}
                </div>

              </div>

              <button
                onClick={handleSubmit}
                style={{
                  marginTop: "20px",
                  padding: "12px",
                  width: "100%",
                  background: "linear-gradient(90deg, #2563eb, #1d4ed8)",
                  color: "white",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "0.3s"
                }}
              >
                {loading ? "Predicting..." : "Predict"}
              </button>
            </div>

            {/* RESULT */}
            {result && (

              <div style={{
                background: "white",
                padding: "25px",
                borderRadius: "15px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
              }}>
                <div id="report">
                  <h3>Result</h3>
                  <p>
                    Status:{" "}
                    <b style={{ color: riskColor }}>

                      {riskText === "Low Risk" &&
                        "✅ Low Risk"}

                      {riskText === "Moderate Risk" &&
                        "🟡 Moderate Risk"}

                      {riskText === "High Risk" &&
                        "⚠️ High Risk"}

                    </b>
                  </p>
                  <p>
                    Probability:{" "}
                    <b style={{ color: riskColor }}>
                      {probability.toFixed(2)}%
                    </b></p>

                  <div style={{ marginTop: "20px" }}>

                    {/* <h3 style={{ color: riskColor }}>
                  {riskText}
                </h3> */}

                    <div
                      style={{
                        width: "100%",
                        height: "25px",
                        background: "#ddd",
                        borderRadius: "20px",
                        overflow: "hidden"
                      }}
                    >
                      <div
                        style={{
                          width: `${probability}%`,
                          height: "100%",
                          background: riskColor,
                          transition: "width 1s ease",
                          boxShadow: `0 0 10px ${riskColor}`
                        }}
                      />
                    </div>

                    {/* <p style={{ marginTop: "10px" }}>
                  Risk Score: {probability.toFixed(2)}%
                </p> */}

                  </div>

                  <h3>Recommendations</h3>
                  {result.prediction === 1 ? (
                    <ul>
                      <li>Consult doctor</li>
                      <li>Reduce cholesterol</li>
                      <li>Exercise daily</li>
                    </ul>
                  ) : (
                    <p>Maintain healthy lifestyle</p>
                  )}

                  <hr />

                </div>
              </div>
            )}

          </>
        )}
        {activePage === "patients" && (

          <div>

            <h1>👨‍⚕️ Patient History</h1>

            <table
              style={{
                width: "100%",
                background: "white",
                borderRadius: "10px",
                marginTop: "20px"
              }}
            >

              <thead>

                <tr>
                  <th>Name</th>
                  <th>Risk</th>
                  <th>Probability</th>
                  <th>Action</th>
                </tr>

              </thead>

              <tbody>

                {history.map((p) => (

                  <tr key={p.id}>

                    <td>{p.name}</td>

                    <td>

                      {
                        p.probability * 100 >= 70
                          ? "⚠ High"
                          : p.probability * 100 >= 35
                            ? "🟡 Moderate"
                            : "✅ Low"
                      }

                    </td>

                    <td>
                      {(p.probability * 100).toFixed(2)}%
                    </td>
                    <td>

                      <button
                        onClick={() => deletePatient(p.id)}
                        style={{
                          background: "#ef4444",
                          color: "white",
                          border: "none",
                          padding: "8px 12px",
                          borderRadius: "8px",
                          cursor: "pointer"
                        }}
                      >
                        ❌ Delete
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}
        {activePage === "reports" && (

          <div>

            <h1>📑 Medical Report</h1>

            {!result ? (

              <p>No report generated yet.</p>

            ) : (

              <div id="medical-report"
                style={{
                  background: "white",
                  padding: "30px",
                  borderRadius: "15px",
                  marginTop: "20px",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
                }}
              >

                <h1 style={{ textAlign: "center" }}>
                  🏥 AI Healthcare Center
                </h1>

                <h2 style={{ textAlign: "center" }}>
                  Heart Disease Analysis Report
                </h2>

                <hr />

                <h3>👤 Patient Information</h3>
                <h2
                  style={{
                    textAlign: "center",
                    marginTop: "15px",
                    color: "#2563eb"
                  }}
                >
                  {form.name}
                </h2>

                <table
                  style={{
                    width: "100%",
                    marginTop: "15px",
                    borderCollapse: "collapse"
                  }}
                >

                  <tbody>

                    {Object.entries(form)
                      .filter(([key]) => key !== "name")
                      .map(([key, value]) => (

                        <tr key={key}>

                          <td
                            style={{
                              border: "1px solid #ddd",
                              padding: "10px",
                              fontWeight: "bold",
                              width: "40%"
                            }}
                          >
                            {key.toUpperCase()}
                          </td>

                          <td
                            style={{
                              border: "1px solid #ddd",
                              padding: "10px"
                            }}
                          >
                            {value}
                          </td>

                        </tr>

                      ))}

                  </tbody>

                </table>

                <hr style={{ marginTop: "25px" }} />

                <h3>🩺 Prediction Result</h3>

                <p>

                  <b>Risk Level:</b>

                  <span style={{ color: riskColor }}>

                    {" "}

                    {riskText}

                  </span>

                </p>

                <p>

                  <b>Probability:</b>

                  {" "}

                  {probability.toFixed(2)}%

                </p>

                {/* RISK BAR */}
                <div style={{
                  width: "100%",
                  height: "30px",
                  background: "#ddd",
                  borderRadius: "20px",
                  overflow: "hidden",
                  marginTop: "20px"
                }}>

                  <div
                    style={{
                      width: `${probability}%`,
                      height: "100%",
                      background: riskColor,
                      transition: "1s"
                    }}
                  />

                </div>

                <hr style={{ marginTop: "25px" }} />

                <h3>💡 Medical Recommendations</h3>

                {probability >= 70 ? (

                  <ul>

                    <li>Immediate cardiologist consultation advised</li>

                    <li>Regular ECG and blood pressure monitoring</li>

                    <li>Reduce cholesterol and saturated fat intake</li>

                    <li>Maintain strict medication schedule</li>

                    <li>Avoid smoking and alcohol</li>

                  </ul>

                ) : probability >= 35 ? (

                  <ul>

                    <li>Routine medical checkups recommended</li>

                    <li>Maintain balanced diet</li>

                    <li>Exercise at least 30 minutes daily</li>

                    <li>Monitor cholesterol levels regularly</li>

                    <li>Reduce stress and improve sleep cycle</li>

                  </ul>

                ) : (

                  <ul>

                    <li>Maintain healthy lifestyle</li>

                    <li>Continue regular exercise</li>

                    <li>Eat nutritious food</li>

                    <li>Annual heart checkup recommended</li>

                  </ul>

                )}

                <hr style={{ marginTop: "25px" }} />

                <p>
                  <b>Generated On:</b>
                  {" "}
                  {new Date().toLocaleDateString()}
                </p>

                <button
                  onClick={generatePDF}

                  style={{
                    marginTop: "25px",
                    padding: "14px",
                    width: "100%",
                    background: "#22c55e",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "16px",
                    cursor: "pointer"
                  }}
                >
                  📄 Download Medical Report
                </button>

              </div>

            )}

          </div>

        )}
      </div>
    </div>
  );
}

export default App;