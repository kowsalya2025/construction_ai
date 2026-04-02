import os
import json
import urllib.request
import urllib.error
from dotenv import load_dotenv

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY", "").strip()

with open("out.txt", "w", encoding="utf-8") as f:
    def test_model(model_name, payload_key="system_instruction"):
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model_name}:generateContent?key={api_key}"
        payload = {
            payload_key: {
                "parts": [{"text": "You are a helpful assistant."}]
            },
            "contents": [{"role": "user", "parts": [{"text": "Hello!"}]}],
            "generationConfig": {"temperature": 0.7, "maxOutputTokens": 300}
        }
        data = json.dumps(payload).encode("utf-8")
        req = urllib.request.Request(url, data=data, headers={"Content-Type": "application/json"}, method="POST")
        try:
            with urllib.request.urlopen(req, timeout=10) as response:
                res = json.loads(response.read().decode("utf-8"))
                f.write(f"SUCCESS {model_name}\n")
        except urllib.error.HTTPError as err:
            f.write(f"FAILED {model_name}: {err.code} - {err.read().decode('utf-8')[:150]}\n")
        except Exception as err:
            f.write(f"ERROR {model_name}: {str(err)}\n")

    f.write("Testing valid models...\n")
    test_model("gemini-2.5-flash")
    test_model("gemini-2.0-flash-lite")
    test_model("gemini-flash-latest")
    test_model("gemini-1.5-flash")
