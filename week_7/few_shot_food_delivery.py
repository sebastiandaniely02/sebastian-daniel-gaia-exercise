import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import FewShotPromptTemplate, PromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
llm = ChatGoogleGenerativeAI(model="gemini-3.5-flash-lite", api_key=GEMINI_API_KEY)

examples = [
    {"review": "Food arrived hot and the rider was super friendly. Will order again!", "sentiment": "Positive"},
    {"review": "Waited 1 hour and the drink was spilled all over the bag.", "sentiment": "Negative"},
    {"review": "Nasi lemak was delicious but delivery took way too long.", "sentiment": "Mixed"},
    {"review": "Order arrived on time. Food was as expected.", "sentiment": "Neutral"},
    {"review": "Wrong order delivered and customer service never replied.", "sentiment": "Negative"},
    {"review": "Cheap delivery fee, but the portion was smaller than the photo.", "sentiment": "Mixed"}
]

example_prompt = PromptTemplate(
    input_variables=["review", "sentiment"],
    template="Delivery Review: {review}\nSentiment: {sentiment}"
)

prompt = FewShotPromptTemplate(
    examples=examples,
    example_prompt=example_prompt,
    prefix="You are a customer feedback analyst for a food delivery app.\nAnalyze the sentiment of the delivery review.\nRespond with ONLY ONE WORD: Positive, Negative, Mixed, or Neutral.\n",
    suffix="Delivery Review: {input}\nSentiment:",
    input_variables=["input"]
)

chain = prompt | llm | StrOutputParser()

print("Food Delivery Review Sentiment Analyzer (type 'quit' to exit)")
while True:
    review = input("Enter delivery review: ").strip()
    if not review:
        continue
    if review.lower() == 'quit':
        break
    try:
        response = chain.invoke({"input": review})
        print(response.strip())
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")