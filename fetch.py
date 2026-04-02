import urllib.request
import urllib.error

try:
    response = urllib.request.urlopen("http://127.0.0.1:8000/ai-agent/debug/")
    content = response.read().decode('utf-8')
except urllib.error.HTTPError as e:
    content = f"HTTP Error {e.code}: {e.read().decode('utf-8')}"
except Exception as e:
    content = f"Error: {str(e)}"

with open("debug_output.txt", "w", encoding="utf-8") as f:
    f.write(content)
