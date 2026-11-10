# servers.py: every MCP server the agent can use
import os
import sys

STDIO = os.path.join(os.path.dirname(__file__), "server", "stdio")
SERVERS = {
    # Local server: the client starts it for you
    "random_number": {
        "command": sys.executable,
        "args": [os.path.join(STDIO, "random_number.py")],
        "transport": "stdio",
    },
    # HTTP server: start it yourself first
    "roll_dice": {
        "url": "http://localhost:8000/mcp",
        "transport": "streamable_http",
    },
}