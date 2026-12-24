# AmeriTech

> **Work in progress.** This site is still being built. Layout, copy, and features may change, and it is not ready to treat as a finished product.

AmeriTech is a single-page site for requesting U.S. auction cars and shipping them from Baltimore to West African ports. Visitors can switch between English and French, choose a destination, review a WhatsApp message, and try a labeled sample tracking timeline.

This is a front-end demo. It does not connect to a live tracking backend, and WhatsApp sending stays off until a destination number is confirmed.

## Run locally

```bash
npm install
npm run dev
```

The dev server listens on [http://127.0.0.1:4177](http://127.0.0.1:4177).

```bash
npm run build
npm run preview
```

## WhatsApp

The destination number lives in `src/config/contact.ts`. Leave `whatsappNumber` empty and `liveSendingEnabled` set to `false` until the real business number is confirmed. After that, store the number as digits only with the country code, then set `liveSendingEnabled` to `true`.

The site never marks a request as sent. A visitor reviews and can edit the message, then taps **Send on WhatsApp**.

## Tracking demo

The sample ID is `AT-2048`. Unknown IDs show a help message. The timeline is sample data only.

## Photos

Vehicle, port, and shipping photographs are from Unsplash and are used under the Unsplash License.
