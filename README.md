# Ubiratan da Motta

Personal portfolio built with HTML, CSS, and browser JavaScript. All assets are served locally. No dependencies, build step, or backend are required.

## Run locally

From the project root, run `python3 -m http.server 4173 --bind 127.0.0.1 --directory public` and open http://127.0.0.1:4173.

## Update

Edit `public/index.html` for the biography, projects, career entries, talks, and links. To add a project, copy one article in the section with the ID `work`. The publications carousel and canvas artwork are in `public/portfolio.js`. Styles are in `public/styles.css`.

Vercel serves the `public` directory. Deploy from the linked project root with `npx vercel --prod --scope ubira`.

## Media

The workshop photographs come from [Ubiratan’s October 2026 post](https://www.linkedin.com/feed/update/urn:li:activity:7516491818050650115/). The organization logos are from the experience section of [Ubiratan’s LinkedIn profile](https://www.linkedin.com/in/ubiratanmotta/). The Ducker mark comes from the [project repository](https://github.com/ubiratanfilho/ducker_financial_peer). The annotated drone frame is an output from the [Faster R-CNN inference notebook](https://github.com/ubiratanfilho/sea-victims-detection/blob/HEAD/models/faster_rcnn_inference.ipynb), using [SeaDronesSee](https://seadronessee.cs.uni-tuebingen.de/). The forecast graphic is an illustration. Font licenses are bundled alongside their files.
