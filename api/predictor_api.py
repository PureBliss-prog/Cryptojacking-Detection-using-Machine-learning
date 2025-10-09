# predictor_api.py
from flask import Flask, request, jsonify
import joblib
import numpy as np

app = Flask(__name__)

# Load your trained Random Forest model
model = joblib.load("cryptojacking_detector1.pkl")

# Define the features (must match training)
FEATURES = [
    "wasm_binary",
    "wasm_count",
    "wasm_bytes",
    "wasm_instantiations",
    "websocket_open",
    "websocket_msgs",
    "websocket_msgs_per_sec",
    "webworkers",
    "postmessage_count",
    "postmessage_per_sec",
    "hash_calls",
    "hash_per_sec",
    "scripts",
    "observed_seconds",
    "ruleSuspicious"
]

@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.get_json(force=True)

        # Ensure all expected features exist (fill missing with 0)
        features_vector = [float(data.get(f, 0)) for f in FEATURES]

        # Convert to numpy array for sklearn
        X = np.array(features_vector).reshape(1, -1)

        # Get prediction
        pred_int = int(model.predict(X)[0])
        pred_raw = "malicious" if pred_int == 1 else "benign"
        proba = model.predict_proba(X)[0].tolist()

        return jsonify({
            "features_sent": {f: data.get(f, 0) for f in FEATURES},
            "prediction_int": pred_int,
            "prediction_raw": pred_raw,
            "probabilities": proba
        })

    except Exception as e:
        return jsonify({
            "error": "internal_server_error",
            "message": str(e)
        }), 500


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)
