import os, base64
from fastapi import FastAPI, File, UploadFile, HTTPException
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser
from dotenv import load_dotenv
from typing import Dict

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-flash-latest",
    api_key=os.getenv("GEMINI_API_KEY")
)

app = FastAPI()

def encode_image(image_content: bytes) -> str:
    return base64.b64encode(image_content).decode()

@app.post("/analyze-image")
async def analyze_image(file: UploadFile = File(...)) -> Dict[str, str]:

    if not file.content_type or file.content_type not in ["image/jpeg", "image/png"]:
        raise HTTPException(status_code=400, detail="Invalid or missing file type. Only JPEG and PNG are allowed.")

    contents = await file.read()

    if len(contents) > 10_000_000:
        raise HTTPException(status_code=400, detail="File too large. Maximum size is 10MB.")

    image = encode_image(contents)

    prompt = ChatPromptTemplate.from_messages([
        ("system", "You are a friendly Malaysian nutrition expert capable of analyzing food images and providing detailed nutritional advice. You are familiar with local dishes such as nasi lemak, roti canai, mee goreng and kuih."),
        ("human", [
            {
                "type": "text",
                "text": """Analyze the image and provide a comprehensive nutritional breakdown and health advice. Follow these steps:
1. Food identification: List every food item you can see. If the image does not contain food, say so politely and stop.
2. Portion estimate: Estimate the portion size of each item (e.g. 1 cup rice, 1 fried egg).
3. Nutrition table: Create a markdown table with columns Item | Calories (kcal) | Protein (g) | Carbs (g) | Fat (g), followed by a TOTAL row.
4. Health rating: Give the meal a score from 1 to 10 and explain the score in 2 sentences.
5. Advice: Give 3 short, practical tips to make this meal healthier.
Keep the language simple. State clearly that all values are estimates.
"""
            },
            {
                "type": "image_url",
                "image_url": {
                    "url": f"data:{file.content_type};base64,{image}",
                },
            },
        ]),
    ])

    try:
        chain = prompt | llm | StrOutputParser()
        res = await chain.ainvoke({})
    except Exception as e:
        print(str(e))
        raise HTTPException(status_code=500, detail="An error occurred while analyzing the image.")

    return {"analysis": res}