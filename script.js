const synonyms = {
  "diabetes": "E11",
  "sugar": "E11",
  "bp": "I10",
  "hypertension": "I10",
  "heart attack": "I21",
  "mi": "I21",
  "cancer": "C00-D49",
  "tb": "A15"
};

const diseaseProfiles = {
  "E11": {
    name: "Type 2 Diabetes",
    risk: "MEDIUM",
    decision: "Conditional",
    description: "Chronic condition affecting blood sugar control."
  },
  "I21": {
    name: "Heart Attack",
    risk: "VERY HIGH",
    decision: "Reject",
    description: "Blocked blood flow to heart muscle."
  },
  "C00-D49": {
    name: "Cancer",
    risk: "VERY HIGH",
    decision: "Reject",
    description: "Uncontrolled abnormal cell growth."
  },
  "A15": {
    name: "Tuberculosis",
    risk: "MEDIUM",
    decision: "Conditional",
    description: "Infectious disease affecting lungs."
  },
  "I10": {
    name: "Hypertension",
    risk: "LOW-MEDIUM",
    decision: "Accept with loading",
    description: "High blood pressure condition."
  }
};

function analyzeDisease() {
  const input = document.getElementById("diseaseInput").value.toLowerCase();
  const resultDiv = document.getElementById("result");

  const icd = synonyms[input];

  if (icd && diseaseProfiles[icd]) {
    const data = diseaseProfiles[icd];

    resultDiv.innerHTML = `
      <h2>📊 Analysis Result</h2>
      <p><b>ICD Code:</b> ${icd}</p>
      <p><b>Disease:</b> ${data.name}</p>
      <p><b>Description:</b> ${data.description}</p>
      <p><b>Risk Level:</b> ${data.risk}</p>
      <p><b>Insurance Decision:</b> ${data.decision}</p>
    `;
  } else {
    resultDiv.innerHTML = "<p>❌ Disease not found. Try another term.</p>";
  }
}
