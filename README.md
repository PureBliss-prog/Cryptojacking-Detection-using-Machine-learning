# 🛡️ OutGuard-Lite: Hybrid Cryptojacking Detection using WebAssembly, WebSocket & Script Behavior

## 📘 Overview
**OutGuard-Lite** is a lightweight hybrid system for detecting in-browser cryptojacking using **WebAssembly**, **WebSocket**, and **script-based behavioral features**.  
It monitors a website’s runtime behavior using Puppeteer, extracts quantitative metrics (like WebAssembly usage, WebSocket messages, hashing calls, etc.), and classifies the site as **benign** or **cryptojacked** using a trained **Machine Learning model (Random Forest)**.

---

## ⚙️ Features
- 🧩 WebAssembly activity detection (count, size, instantiations)
- 🔗 WebSocket connection tracking (open count, message rate)
- ⚙️ Web worker monitoring
- 💬 PostMessage and hashing API tracking
- 📈 Real-time quantitative metrics collection
- 🤖 ML-based classification using Random Forest
- 🧠 Dataset creation and enrichment pipeline

---

## 🏗️ Project Structure
Outguard-lite1/
├── collector/
│ ├── monitor.js # Main monitoring script (collects metrics per site)
│ ├── collect_dataset.js # Batch dataset collector
│ ├── dataset_enriched.json # Generated dataset (benign + cryptojacked)
│ └── sites.txt # List of target URLs
│
├── model/
│ ├── train_model.ipynb # Model training notebook (Random Forest)
│ ├── model.pkl # Trained ML model
│ └── predict.py # Python script to classify new metrics
│
├── server/
│ ├── server.js # Node.js API backend (optional for live detection)
│ └── package.json
│
└── README.md


---

## 🚀 Step-by-Step Setup

### 🧱 Step 1: Install Dependencies
```bash
cd Outguard-lite1/collector
npm install puppeteer


If using the backend API:

cd ../server
npm install express cors body-parser

🌐 Step 2: Add Target Sites

Edit the file:

collector/sites.txt


Add URLs line-by-line, for example:

https://www.google.com
https://www.wikipedia.org
https://www.github.com
https://share.google/mvj18Yz1xW15EUcnx

🧩 Step 3: Collect Metrics

Run:

cd collector
node collect_dataset.js


✅ This will:

Visit each site using Puppeteer

Collect WebAssembly, WebSocket, and other script-based metrics

Save results in dataset_enriched.json

Example output:

📊 Extracted metrics: {
  wasm_count: 0,
  websocket_open: 0,
  hash_calls: 0,
  scripts: 17
}
✅ Dataset saved to dataset_enriched.json

📚 Step 4: Create Dataset

Once multiple benign and cryptojacked sites are tested, merge all generated JSON data into a single CSV file for training.

Run in Python:

import pandas as pd, json

with open('dataset_enriched.json', 'r') as f:
    data = json.load(f)

df = pd.DataFrame(data)
df.to_csv('dataset_enriched.csv', index=False)

🧠 Step 5: Train Machine Learning Model

Use the notebook:

model/train_model.ipynb


Algorithm: Random Forest Classifier

Example features:

['wasm_count', 'wasm_bytes', 'wasm_instantiations',
 'websocket_open', 'websocket_msgs_per_sec',
 'postmessage_per_sec', 'hash_per_sec', 'scripts']


Label:

1 = Cryptojacked
0 = Benign


The model is saved as model.pkl.

🔍 Step 6: Run Prediction

Use:

python predict.py


Example:

python predict.py --input test_metrics.json


Output:

🔎 Prediction: Cryptojacked (label = 1)

🧾 How to Test a New Website

You can test any new or unknown website in two simple steps:

1️⃣ Collect metrics for the site

cd collector
node monitor.js https://example.com


This will generate a metrics JSON file (e.g., metrics_example.json).

2️⃣ Run the model prediction

cd ../model
python predict.py --input ../collector/metrics_example.json


Output example:

Prediction: Benign (label = 0)

📊 Recommended Dataset Size
Type	Minimum	Ideal	Example Sources
Benign Sites	50	100+	Google, Wikipedia, GitHub, BBC, Medium, StackOverflow
Cryptojacked Sites	20	50+	Archived CoinHive mirrors, cryptojacking test pages, controlled injected miners

🧠 The larger and more diverse the dataset, the more accurate the detection model will become.

🧪 Example Metric Fields
Feature	Description
wasm_count	Number of WebAssembly modules loaded
wasm_bytes	Total bytes of WebAssembly code
wasm_instantiations	Count of instantiation calls
websocket_open	Number of WebSocket connections
websocket_msgs_per_sec	Avg message rate
hash_per_sec	Hashing API calls per second
postmessage_per_sec	Message exchange rate
scripts	Total script tags on the page
🔬 Future Enhancements

Add CPU utilization and memory metrics (optional)

Integrate dynamic scoring engine for runtime decisions

Extend dataset collection automation

Deploy a real-time dashboard using Node + React
