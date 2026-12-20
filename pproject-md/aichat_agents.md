## Build an agent once, then just talk to it

Most chat apps make you explain yourself every time: *"act as a translator, keep the formatting, don't add comments..."*

In Aichat you write those instructions once, as an **agent** with a name, a system prompt and a model. After that you pick the agent and start typing. It runs on a model on my own GPU through Ollama, with Google Gemini supported as a cloud option.

![Typing meeting notes and watching the agent's reply stream in](/pproject-md/aichat_agents/streaming.gif)

*Recorded from the running app, with Llama 3.2 on a local RTX 4060 Ti.*

| 55 ms | 2.1 s | 1 command |
|---|---|---|
| median time to the first token | median time for a full reply of about 215 tokens | starts the database, migrations, API and web app |

---

## A quick tour

### Pick an agent and ask

Each agent carries its own instructions and model, so there is nothing to configure in the chat itself.

![New chat page with the list of agents open](/pproject-md/aichat_agents/new_chat.png)

### Get an answer in the shape you asked for

This agent was told to sort meeting notes into decisions, action items and open questions, and never to invent an owner. The rollback plan had no owner, so it landed under open questions.

![A chat with the Meeting Summarizer agent](/pproject-md/aichat_agents/chat.png)

### Create your own agents

No code and no redeploy. Edit the system prompt, save, and the next message uses it.

![Editing an agent's name, description, system prompt and model](/pproject-md/aichat_agents/agent_form.png)

![Grid of agents](/pproject-md/aichat_agents/agents.png)

### Delete an agent without losing its chats

Deleting an agent doesn't erase what it told you. Its chats stay readable, and the app explains why they can't continue.

![A read-only chat whose agent was removed](/pproject-md/aichat_agents/agent_removed.png)

---

## How it works

![Architecture: a React app talks to FastAPI, which runs LangChain agents backed by PostgreSQL and Ollama or Gemini](/pproject-md/aichat_agents/architecture.png)

The backend is three Python packages, and imports only go one way: `api → agents → db`. The agent code knows nothing about HTTP, so a background worker could run the same agents later without a rewrite.

### What happens when you press send

![Sequence of one message, from the browser to the model and back](/pproject-md/aichat_agents/message_flow.png)

The browser sends only the new message. The backend loads the earlier ones from PostgreSQL, so a chat survives a refresh, a restart or a different browser.

---

## Decisions I'd defend

**Wait for the first token before answering.** Once a stream starts with HTTP 200, the status code can't change. So the API holds its response until the model produces its first token. If the model is offline, the browser gets a real 502 and a clear message instead of a stream that dies.

**Save the question first and the answer last.** Your message is stored when the run starts, and the reply only when it is complete. I cancelled a run halfway to check: the question was still there, with no half-finished answer in the history.

**PostgreSQL for everything, including chat memory.** I considered MongoDB for the messages. But agents, models and conversations are linked records, and LangGraph can already store its memory in PostgreSQL. One database is simpler to run and back up.

**Keep API keys out of the browser and the database.** The first version called Gemini from the frontend, which exposed the key. Now only the backend reads it.

---

## Three bugs that taught me something

**The stream that didn't stream.** Replies arrived in one piece on my PC but token by token in Docker. The cause was Python 3.10: LangGraph's streaming needs 3.11 or newer to pass its context through async calls. The Docker image runs 3.12.

**The startup that failed because it succeeded.** Docker Compose reported an error whenever the migration container finished its job and exited. Making the API depend on that container *completing successfully* fixed it, and now the API can never start on an outdated schema.

**The API that only broke on Windows.** The async PostgreSQL driver can't use Windows' default event loop. The API now checks for this at startup and says how to fix it, instead of failing later with a confusing error.

---

## From v0.2 to now

This is where the project started: one page, one model picker, and no memory after a refresh. See the [earlier version's project page](#/pproject/aichat) for details.

![The earlier version of the app](/pproject-md/aichat/aichat_v0_2.png)

| | v0.2 | Now |
|---|---|---|
| **Instructions** | Retyped in every chat | Saved as reusable agents |
| **History** | Lost on refresh | Stored in PostgreSQL |
| **Streaming** | Gemini's own JSON format | Server-Sent Events, the same for every model |
| **Gemini key** | In the browser | In the backend only |
| **Database changes** | No database | Alembic migrations on every start |

---

## Built with

- **Frontend:** React 19, MUI, React Query, React Router
- **Backend:** Python 3.12, FastAPI, SQLAlchemy 2, Pydantic
- **AI:** LangChain, LangGraph, Ollama, Google Gemini
- **Data and infrastructure:** PostgreSQL 17, Alembic, Docker Compose

---

## What's missing, and what's next

This is a working personal project, not a finished product:

- **No sign-in yet**, so it isn't ready for the public internet.
- **Everything shown here ran on Ollama.** Gemini support is built but still needs a full test on the new backend.
- **The first reply after a restart is slow**, up to a minute while the model loads into GPU memory.

Next I want to give agents **tools through MCP**, connect several agents into **LangGraph workflows**, and use **Redis** so a reply keeps generating after you close the tab.

---

## Code

The [GitHub repository](https://github.com/richardsugiarto/AIchat) currently holds the earlier version. The version on this page isn't published yet.

*How I measured: 10 requests with the same prompt, each in a new chat, after one warm-up request, with Llama 3.2 through Ollama on an RTX 4060 Ti 16 GB. Repeating a prompt lets Ollama reuse cached work, so a brand-new prompt can take longer to start. The slowest first token was 3.7 s.*
