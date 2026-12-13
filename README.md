# Ubiratan da Motta

Source for [Bira's portfolio](https://ubiratanmotta.vercel.app/).

## Preview

Run `python3 -m http.server 4173 --bind 127.0.0.1 --directory public` in this directory and open [the local page](http://127.0.0.1:4173/). The static site has no build step or external runtime dependencies. The external links take visitors to LinkedIn, Spotify, GitHub or their email app.

## What to review

- **Opening.** The two blue words in “building ai, from models to systems” link to the open-source projects and career section. The curves illustrate two different distributions. They use no employer data.
- **Experience.** Select an organization to read about the work. The arrow keys move between roles. On narrow screens the tabs run horizontally.
- **Projects.** Ducker’s silent demo loops inline. Use the player to pause or view it full screen. With reduced motion enabled, press play to start. Switch between a follow-up and its search query. Compare the two BBAS3 forecasts and select either plot for a closer look. On phones, the plots open at the test interval. Filter Damian Lillard’s shot chart by point value.
- **Publications.** Use the arrows or swipe between the ML hackathon, the Nubank workshop and the Pod & Dev episode.

## Sources

- Bira supplied the cover portrait. The team photo comes from [his post about the ML hackathon](https://www.linkedin.com/feed/update/urn:li:activity:7534247760452120577/). The 1200 × 630 link preview uses the same portrait and typography as the home page.
- The stage photo is from the [workshop post](https://www.linkedin.com/feed/update/urn:li:activity:7516491818050650115/). The organization logos come from [Bira's profile](https://www.linkedin.com/in/ubiratanmotta/). The podcast links to [Pod & Dev on Spotify](https://open.spotify.com/episode/4jcm0OTb0XNtsjL1NHFw5g).
- The Ducker video uses the complete 32-second [project tutorial](https://github.com/ubiratanfilho/ducker_financial_peer/blob/88cd25f43766f6617c10bc783e74baccd2ffd570/images/tutorial_ducker.mp4). The 800 × 864 crop keeps the Portuguese interface in view. Both the WebM (VP9) and MP4 (H.264) versions preserve all 967 frames at 30 fps and contain no audio stream. The poster is the opening frame. The English exchange illustrates how the [retriever](https://github.com/ubiratanfilho/ducker_financial_peer/blob/main/chatbot/tutor.py#L55-L74) uses prior messages to turn follow-ups into standalone questions. The logo comes from the project.
- The BBAS3 plots come directly from the [forecasting notebook](https://github.com/ubiratanfilho/stocks_forecasting/blob/main/src/models.ipynb). Each shows a single historical run. The page displays saved outputs without running models or requesting credentials.
- The HotShot NBA court uses the 29 rows for game `0022200727` in the saved distance-sorted output of the [shot chart notebook](https://github.com/ubiratanfilho/HotShot/blob/e60147cd177ce0bbd4cf7f80fced6fbbd0a882ef/src/NBA_shotcharts.ipynb). The inline SVG preserves `LOC_X` and `LOC_Y` in tenths of a foot relative to the rim. Each mark uses `SHOT_MADE_FLAG`. The two groups separate shots inside and outside the three-point line, including the corner. The summaries use the notebook’s `SHOT_DISTANCE` and match the [NBA box score](https://www.nba.com/game/uta-vs-por-0022200727/box-score). The chart excludes free throws.
- The bundled fonts include their license files in `public/assets/fonts`.

## Edit

Change the copy and links in `public/index.html`, the layout and colors in `public/styles.css`, the controls and illustrations in `public/portfolio.js`, and the saved theme preference in `public/theme.js`. Add new publications at the start of `#publication-track`. The carousel counts the links automatically. When changing the stylesheet or the main script, update the corresponding `?v=` value in `index.html` with the first eight characters of the file’s SHA-256 hash.

## Deployment

Vercel serves the `public` directory. From the linked project root, run `npx vercel deploy --prod --scope ubira`.
