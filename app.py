from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

API_KEY = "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"

@app.route("/generate", methods=["POST"])
def generate():


    prompt = request.json.get("cat Image")

    response = requests.post(
        "https://ai.api.nvidia.com/v1/genai/black-forest-labs/flux.1-kontext-dev",
        headers={
            "Authorization": "Bearer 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",
            "Accept": "application/json"
        },
        json={
            "prompt": "Cat Image",
            "image": "data:image/png;example_id,0",
            "aspect_ratio": "match_input_image",
            "steps": 30,
            "cfg_scale": 3.5,
            "seed": 0
        }
    )

    return jsonify(response.json())


if __name__ == "__main__":
    app.run(debug=True)
