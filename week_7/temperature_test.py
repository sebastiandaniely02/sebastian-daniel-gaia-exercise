import os
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()

prompt = ChatPromptTemplate.from_messages([
    ("system", "You are a helpful assistant. Keep answers under 30 words."),
    ("human", "{input}")
])

question = "Suggest a name for a new coffee shop."

for temp in [0.0, 1.0, 2.0]:
    llm = ChatGoogleGenerativeAI(
        model="gemma-4-26b-a4b-it",
        temperature=temp,
        api_key=os.getenv("GEMINI_API_KEY")
    )
    chain = prompt | llm | StrOutputParser()
    print("\n" + "=" * 20 + f" Temperature {temp} " + "=" * 20)
    for run in range(1, 4):
        try:
            response = chain.invoke({"input": question})
            print(f"Run {run}: {response.strip()}")
        except Exception as e:
            print(f"Run {run}: Error - {e}")