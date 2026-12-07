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

