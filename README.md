<img src=".github/banner.svg" width="100%" alt="Trading Apps: Web and mobile front ends for trading tools and chat assistants.">

# Trading Apps

Four front-end prototypes built around trading tools. Each folder is a separate app.

| App | Stack | What works |
| :-- | :-- | :-- |
| [`gold_chat_api`](gold_chat_api) | React, Express, OpenAI | Chat about gold with an Arabic analyst persona |
| [`consultancy_web`](consultancy_web) | Next.js 15, NextAuth, Prisma, PostgreSQL | Registration and login. Members, lists and messages are placeholder pages |
| [`honest_chat_flutter`](honest_chat_flutter) | Flutter | Arabic chat interface |
| [`trading_app_flutter`](trading_app_flutter) | Flutter | Chat screen, early stage |

## Run an app

**Gold chat**

```bash
cd gold_chat_api/backend
npm install
echo OPENAI_API_KEY=your_key > .env
node server.js                 # http://localhost:5000

cd ../frontend
npm install
npm start
```

**Consultancy web**

```bash
cd consultancy_web
npm install                    # set DATABASE_URL and AUTH_SECRET in .env first
npx prisma db push
npm run dev
```

**Flutter apps**

```bash
cd honest_chat_flutter         # or trading_app_flutter
flutter pub get
flutter run
```

## Credits

`consultancy_web` started from the [HeroUI](https://heroui.com) Next.js template, and its license is kept in that folder.

---

Built by [Filopater Hany](https://github.com/FiloHany) · [LinkedIn](https://linkedin.com/in/filo-hany)
