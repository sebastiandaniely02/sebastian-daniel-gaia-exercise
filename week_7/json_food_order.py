import os, json
from dotenv import load_dotenv
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import JsonOutputParser
from pydantic import BaseModel, Field
from typing import List, Optional

load_dotenv()
llm = ChatGoogleGenerativeAI(
    model="gemini-3.5-flash-lite",
    api_key=os.getenv("GEMINI_API_KEY")
)

class OrderItem(BaseModel):
    name: str = Field(description="Name of the food or drink item")
    quantity: int = Field(description="Number of this item ordered")
    notes: Optional[str] = Field(default=None, description="Special request for this item, e.g. less sugar, no spicy. Null if none")

class FoodOrder(BaseModel):
    items: List[OrderItem] = Field(description="List of items the customer ordered")
    order_type: str = Field(description="Either 'delivery' or 'pickup'")
    delivery_address: Optional[str] = Field(default=None, description="Delivery address. Null if pickup or not mentioned")
    requested_time: Optional[str] = Field(default=None, description="Requested delivery or pickup time. Null if not mentioned")

output_parser = JsonOutputParser(pydantic_object=FoodOrder)

chat_prompt = ChatPromptTemplate.from_messages([
    ("system", """You are an order-taking assistant for a Malaysian restaurant. Extract the order details from the customer's message into the specified JSON format.
Only use information stated in the message. If something is not mentioned, use null. Do not invent items."""),
    ("human", "{request}\n{format_instructions}")
])

chain = chat_prompt | llm | output_parser

print("Food Order Extractor (type 'quit' to exit)")
while True:
    message = input("\nEnter customer message: ").strip()
    if not message:
        continue
    if message.lower() == "quit":
        break
    try:
        response = chain.invoke({
            "request": message,
            "format_instructions": output_parser.get_format_instructions()
        })
        print(json.dumps(response, indent=4, ensure_ascii=False))
    except Exception as e:
        print(f"Error: {e}")

print("\nProgram ended.")
