# AI Log – Greedy Adventures

## 1. Project Understanding & Initial Setup (ChatGPT Prompts)

1. Tell me what is expected in assignment?

2. What is chat SDK

3. What to build
   - A chat widget on a copy of our homepage
   - Package cards in the chat: photo, price, what's included
   - Photos and videos shown inside the chat
   - A booking card with a date picker; the user confirms before anything is saved
   - Answers only from our information; when unsure, it says so and offers a human
   - Which opensource free SDK will support all this?

4. How can I use company website data? specially images and videos

5. In scrappping how to scrap? will I get images and videos too in scarpping?

6. Tell me how can I build exact same webpage as given

7. Should I use claude code or cursor?

8. Or should I use opencode

9. I will use cursor. my steps are as follows: 1) create next app 2)create copy of homepage and add widget Icon on it. 3) create postgresql db to store all the information. 4) copy data of each destination. 5) work on SDK and chatbot. if you I want to suggest any changes then pls do that

10. I have created the next application tell me steps so I can give outer html and css files to opencode to setup homepage

11. Give me prompt for opencode to recreate homepage. include main link in it.

## 2. Initial Project Setup (Using OpenCode)

1. Create a Next.js Application

2. Recreate the Greedy Adventures homepage (https://greedyadventures.com/) in my existing Next.js project.

Use the HTML and CSS files available in the `reference/` folder to understand and replicate the original design as closely as possible.

Requirements:
- Recreate all main homepage sections, navigation, hero, destinations, gallery, FAQs and footer.
- Match the original colours, fonts, spacing, images and overall layout.
- Make it fully responsive for mobile and desktop.
- Use reusable React components and TypeScript.
- Reuse original website images and assets wherever possible.
- Do not modify files inside the `reference/` folder.
- Do not add the chatbot yet; focus only on the homepage.

Implement the changes, run the application, and fix any errors.

3. create chatbot floating button. just write above the contact us

## 3. PostgreSQL Database Setup (Using Copilot)
1. Greedy Adventures - Take-home assignment.pdf
 we have to build this but one by one. I have build same homepage as given site. and aslo created chatbot button on it. now we will work on database then we will focus on chatbot and SDK. I will use postgresql. only focus on that for now. If you want anything ask me for that.

2. connect with database I have created .env. and use prisma. prisma/schema.prisma: generator client {
provider = "prisma-client-js"
}

datasource db {
provider = "postgresql"
url = env("DATABASE_URL")
directUrl = env("DIRECT_URL")
}

3. Just tell me that now how will we integrate Vercel SDK in it? (If you think any other SDK would be better then explain about that). The requirements are • Package cards in the chat: photo, price, what's included
• Photos and videos shown inside the chat
• A booking card with a date picker; the user confirms before anything is saved
• Answers only from our information; when unsure, it says so and offers a human tell me for each requiremnets that how we will ensure about it. just tell dont change any code

4. just tell me is this information covereed in data.js about mount abu. tell me all the information , images, videos that are stored in data.js or in postgresql about mount abu

5. Use the Firecrawl MCP server to map https://greedyadventures.com/

Discover all available URLs and return the list.

Do not use browser search or another scraping method. I specifically want you to use the Firecrawl MCP tools.

Tell me if the Firecrawl tools are unavailable. dont chnage any code

6. I have connected my firecrawl MCP server as well as supabase MCP server to AI agent. the next task is scrap all data of (https://greedyadventures.com/) of all destinations, things to do at that destination, packages at that destination with all info and FAQ, memories. I want evrything. in proper well structured in database. If you want you can delete previous all data, tables in database instead of rewriting same. Keep db structure and schema such that it should be easy to fetch from it when user will ask question.



## 4. Chatbot & SDK Integration (Using Copilot)
1. we have created a chatbot UI previously. now develop its backend, all tools/functions to fetch data from database so LLM will able to generate answer from it. Use vercel AI SDK for this. we will use gemini or grok llm whicherver you feel best. chatbot should provide following functionality.
• A chat widget on a copy of our homepage (done)
• Package cards in the chat: photo, price, what's included
• Photos and videos shown inside the chat
• A booking card with a date picker; the user confirms before anything is saved
• Answers only from our information; when unsure, it says so and offers a human. if you want anything then ask me like llm api or other anything. make bot such as it will attract customers. for ex. if customer talking about pattaya trip then show photos videos experiences of that trip. or takilking about skydiving then show sbout that. Dont show evrything from database unless asked for that. Just something to attaract.

2.

## Additional Copilot Session Log

The original notes above are preserved. The available Copilot-session prompts, in order, are recorded in [session-prompts.md](./session-prompts.md). That transcript redacts a posted API key and a local attachment path; it covers the session history available to this workspace, not unexported prompts from other AI tools.