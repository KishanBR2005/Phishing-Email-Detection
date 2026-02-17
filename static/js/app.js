// Frontend interaction: sample emails, API calls, and result rendering

const samplePhish = `From: security@banking-example.com
Subject: Immediate Action Required: Verify Your Account

Dear Customer,

We detected unusual activity on your account. To ensure continuity of services, please verify your account immediately by clicking the link below:

http://banking-example.verify-account-login.com/secure

Failure to verify within 24 hours will result in temporary suspension of your account.

Sincerely,
Security Team`;

const sampleLegit = `From: hr@yourcompany.com
Subject: Lunch & Learn — Next Wednesday

Hi team,

We will hold a "Lunch & Learn" session next week to talk about the upcoming product release and best practices.

Please RSVP by Tuesday and let us know any topics you'd like to cover.

Thanks,
People Ops`;

const emailEl = document.getElementById('emailText');
const analyzeBtn = document.getElementById('analyzeBtn');
const loadPhishBtn = document.getElementById('loadPhish');
const loadLegitBtn = document.getElementById('loadLegit');
const clearBtn = document.getElementById('clearBtn');

const predictionEl = document.getElementById('prediction');
const confidenceEl = document.getElementById('confidence');
const indicatorsEl = document.getElementById('indicators');
const explanationEl = document.getElementById('explanation');

loadPhishBtn.addEventListener('click', () => { emailEl.value = samplePhish; });
loadLegitBtn.addEventListener('click', () => { emailEl.value = sampleLegit; });

clearBtn.addEventListener('click', () => { 
  emailEl.value = '';
  predictionEl.innerHTML = 'Prediction: <strong>—</strong>';
  confidenceEl.innerHTML = 'Confidence: —';
  indicatorsEl.innerHTML = 'Indicators: —';
  explanationEl.innerHTML = 'Explanation: —';
  document.body.classList.remove('legitimate-result', 'phishing-result');
});

analyzeBtn.addEventListener('click', async () => {
  const text = emailEl.value;
  if (!text.trim()) return alert('Please paste an email to analyze.');

  // Send to backend
  try {
    const resp = await axios.post('/analyze', { email: text });
    const data = resp.data;

    // Display prediction
    predictionEl.innerHTML = `Prediction: <strong>${data.prediction}</strong>`;
    confidenceEl.innerHTML = `Confidence: <strong>${data.confidence}%</strong>`;
    indicatorsEl.innerHTML = `Indicators: <strong>${data.indicators.length ? data.indicators.join('; ') : 'None detected'}</strong>`;
    explanationEl.innerHTML = `Explanation: ${data.explanation}`;

    // Visual cue
    if (data.prediction === 'Phishing') {
      predictionEl.classList.remove('text-success');
      predictionEl.classList.add('text-danger');
      document.body.classList.remove('legitimate-result');
      document.body.classList.add('phishing-result');
    } else {
      predictionEl.classList.remove('text-danger');
      predictionEl.classList.add('text-success');
      document.body.classList.remove('phishing-result');
      document.body.classList.add('legitimate-result');
    }
  } catch (err) {
    console.error(err);
    if (err.response && err.response.data && err.response.data.error) {
      alert('Error: ' + err.response.data.error);
    } else {
      alert('Unexpected error occurred. Check console.');
    }
  }
});
