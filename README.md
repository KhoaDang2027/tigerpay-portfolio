# TigerPay | Portfolio demo

A standalone **React Native / Expo** example inspired by a wallet project. This is a newly written portfolio simulation, not the original application or its source code.

- Simulate a top-up or withdrawal and view the activity list.
- Keep money values in integer cents, reject overdrafts, and make ledger operations idempotent by transfer ID.
- Run the ledger independently of the mobile UI using Node’s test runner.

## Run locally

Requires Node 20.19 or newer and an Expo-compatible iOS/Android development environment.

~~~sh
npm install
npm start
~~~

Open the Expo development server with a compatible client or emulator. Run **npm test** for the ledger tests. See [Expo SDK compatibility](https://docs.expo.dev/versions/v54.0.0/).

The balance is in memory and resets on reload. No Stripe account, credentials, bank details, backend, or live payments are used.
