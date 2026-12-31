# jaideeprao.com

Dr. Jaideep Rao’s portfolio brings together community medicine, quantum health research and digital health tools. GitHub Pages serves the static site from the root of the main branch. The CNAME file sets the custom domain.

## Local preview

Run this command from the repository root with Python 3 installed.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [the local homepage](http://127.0.0.1:8000/). No build step is required. Use HTTP so the browser can load JavaScript modules. The contact form uses a separate Cloudflare Worker configured for the live domain. Keep the Resend API key in Worker secrets.

## Where to edit

| Files | Purpose |
| --- | --- |
| index.html and assistant.html | Homepage, profile, research collection and narrated tour |
| js/quantum.js | Interactive red blood cell and study navigation in 3D Orbit |
| research.html and js/zenodo.js | Publications, Zenodo search and filters |
| pause.html, decades.html, orthobiosis.html and televaidyam.html | App guides |
| contact.html, js/contact.js and worker.js | Contact form, client validation and delivery |
| js/assistant*.js and audio/assistant/ | Section narration, topic controls, captions and recorded audio |
| css/, fonts/ and images/ | Shared styles, local typefaces, licences and images |

## Updating the research collection

1. Check the results DOI, authors, publication date and protocol on Zenodo. Keep the protocol and results together in one entry.
2. Update the record list and detail data in both index.html and assistant.html. Add the corresponding entry in research.html. Check the totals, search terms, filter labels and links across all three pages.
3. Review the research and studies entries in js/assistant-lines.js. When the spoken totals change, update research.mp3 and studies.mp3 alongside the captions, word start times and mouth animation. The homepage tour uses a separate recording and inline timing data.
4. Change the version query on the six section pages and the matching module imports in js/assistant.js so returning visitors receive the updated scripts and audio.

## Release checks

- Open [Research](http://127.0.0.1:8000/research.html), search by DOI and compare the filtered results with the displayed counts.
- Enable Listen, play the introduction and select Quantum research in Assistant. Check that both recordings match the captions.
- Test mobile and desktop navigation, keyboard controls and reduced motion. Use a mock response when testing contact form delivery.
- After pushing to main, check the GitHub Pages deployment and verify the changed pages and audio at [jaideeprao.com](https://jaideeprao.com/).
