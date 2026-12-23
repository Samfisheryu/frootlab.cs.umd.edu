# FROOT Lab homepage studies

![Network and campus designs for FROOT Lab](../.github/readme/design-studies.png)

Run the static server from the repository root and open [the comparison page](http://127.0.0.1:8137/studies/).

```sh
python3 -m http.server 8137 --bind 127.0.0.1
```

The Network and Campus studies extend to the project, publication, team and news pages. An optional `?study=network` or `?study=campus` selects the appropriate layout in `interior.js`. Links keep the study and publication filters when switching between B and C. The original redesign is still at `../index.html`.

| Study | Desktop | Mobile |
| --- | --- | --- |
| A — Journal | [Research questions and paper links](previews/journal.webp) | [390px](previews/journal-mobile.webp) |
| B — Network | [Interactive publication index](previews/network.webp) | [390px](previews/network-mobile.webp) |
| C — Campus | [Campus photograph and research directory](previews/campus.webp) | [390px](previews/campus-mobile.webp) |

In B each ribbon links to a topic from the BibTeX archive. Its position and width do not indicate a ranking or paper count. In C the expandable research summaries provide direct links to the same archive and the project pages.

## Credits

- A uses [Currants, after Henriette Vincent, 1820](https://commons.wikimedia.org/wiki/File:Vincent_ribes-rubrum-1820.jpg), a public-domain engraving. EB Garamond is distributed under the [SIL Open Font License](media/OFL.txt).
- B uses original SVG paths and the site's bundled DM Sans.
- C uses [Iribe Center UMD College Park MD](https://commons.wikimedia.org/wiki/File:Iribe_Center_UMD_College_Park_MD.jpg) by Blacktupelo, licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The original photo is stored unchanged. The cropped color rendition in the page and the preview images is also under CC BY-SA 4.0.
