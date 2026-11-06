import os
import requests
from dotenv import load_dotenv
from tavily import TavilyClient
from langchain.tools import tool
from langchain.agents import create_agent
from langchain_google_genai import ChatGoogleGenerativeAI
from langchain_core.messages import HumanMessage
from typing import Dict, Any

load_dotenv()
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
TAVILY_API_KEY = os.getenv("TAVILY_API_KEY")
tavily_client = TavilyClient(api_key=TAVILY_API_KEY)
llm = ChatGoogleGenerativeAI(model="gemini-2.5-flash", api_key=GEMINI_API_KEY)


@tool("calculator", description="Performs mathematical calculations.")
def tool1(expression: str) -> str:
    try:
        result = eval(expression)
        return str(result)
    except Exception as e:
        return f"Error: {e}"


@tool("web_search", description="Search the web for information.")
def tool2(query: str) -> Dict[str, Any] | str:
    try:
        return tavily_client.search(query)
    except Exception as e:
        return f"Error: {e}"


@tool(
    "get_exchange_rate",
    description=(
        "Get the latest currency exchange rate between two currencies. "
        "Use 3-letter ISO currency codes, e.g. base='USD', target='MYR'."
    ),
)
def tool3(base: str, target: str) -> str:
    url = "https://api.frankfurter.dev/v1/latest"
    params = {"base": base.upper(), "symbols": target.upper()}
    try:
        response = requests.get(url, params=params, timeout=10)
        response.raise_for_status()
        data = response.json()
        rate = data["rates"][target.upper()]
        return f"1 {data['base']} = {rate} {target.upper()} (date: {data['date']})"
    except Exception as e:
        return f"Error: {e}"


tools = [tool1, tool2, tool3]
agent = create_agent(
    model=llm,
    tools=tools,
    system_prompt="You are a helpful assistant. Use get_exchange_rate for any currency question.",
)

question = HumanMessage(content="What is the current exchange rate from US dollars to Malaysian Ringgit?")
response = agent.invoke({"messages": [question]})

final_message = response["messages"][-1]
print(final_message.text)