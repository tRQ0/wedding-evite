# Tushar & Satakshi

A static wedding invitation for the browser: cream paper, maroon ink, watercolor flowers, and the words for this wedding.

Tushar, son of Pradeep Sharma and Beena Sharma, and Satakshi, daughter of Mr. Brajendra and Mrs. Mamta. Sunday, 14 February 2027. Dinner from 8pm at Sagun Banquet, Sector 121, Garhi Chaukhandi, Noida, near Tikona Park and Parthala Bridge.

Every name, time, phone, and address is in `src/content/wedding.ts`. Change that file and the page follows.

## Run it

```bash
npm install
npm run dev
```

The dev server is at [http://localhost:4731](http://localhost:4731).

```bash
npm run build
npm run preview
```

`npm run build` writes a static `dist/` folder. Asset paths are relative, so the same build works at the root of a GitHub Pages site or in a project subpath.

## GitHub Pages

1. Push this project to the repository’s default branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. The workflow in `.github/workflows/pages.yml` publishes `dist` on every push to `master` or `main`.

RSVP opens WhatsApp to the Sharma house numbers, `8219265881` and `9736907366`. The banquet numbers are for the hall. The page does not store replies.

## Design

Colors and type live in `.stitch/DESIGN.md`. The page follows that file.
