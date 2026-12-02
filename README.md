# Plain Auto Talk

Turns an auto technician's shorthand notes into a plain English customer report with the shop's real prices,
an urgency rating for each item, open NHTSA safety recalls, upcoming scheduled maintenance, and a chat that
answers the customer's follow up questions. Pilot shop: Hillcrest Auto Care (fictional), Dallas.

## How it works
1. Retrieval: technician shorthand is expanded and matched (BM25 plus phrase boosts) against the shop knowledge base
   in `lib/kb` (service menu with shop approved explanations, maintenance schedules, shop policies).
2. Live data: open recalls from the NHTSA public API.
3. Generation: Claude (Haiku 5.5 by default) writes each explanation through a forced tool call, choosing only menu codes.
4. Prices are attached in code from the menu, so the model never writes a price.
5. The report travels inside the share link, so the customer page needs no login or database.

## Run
Set `ANTHROPIC_API_KEY`, then `npm install && npm run dev`. `npm run eval:retrieval` checks retrieval accuracy.
