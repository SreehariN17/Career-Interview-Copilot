from google import genai
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Create Gemini client
client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

def generate_response(prompt):
    models = [
        "gemini-2.5-flash",
        "gemini-2.5-flash-lite"
    ]

    for model in models: 
        try: 
            response = client.models.generate_content(
                model=model,
                contents=prompt
            )
            return response.text
        except Exception as e:
            print(f"{model} failed: {e}")
    
    return "Sorry, the AI service is temporarily unavailable. Please try again."