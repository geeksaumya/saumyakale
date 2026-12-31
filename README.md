# Saumya Kale

[Portfolio](https://saumyakale.netlify.app/) · [Résumé](https://saumyakale.netlify.app/Saumya-Kale.pdf)

## Update the résumé

[Edit the LaTeX on GitHub](https://github.com/geeksaumya/saumyakale/edit/main/resume/main.tex) and commit the change to `main`. Netlify compiles the résumé and publishes the site together. A failed build leaves the previous deployment available.

The editable file is [resume/main.tex](resume/main.tex). The PDF is generated at build time and stays out of Git. Keep it to one A4 page. Check the public download after each update.

## Preview locally

With Tectonic installed, run `bash scripts/build.sh` and serve the `dist` directory with `python3 -m http.server 8765 --directory dist`. Open [the local preview](http://127.0.0.1:8765/).

On macOS, `resume/update.command` refreshes the local PDF for a preview from the project root. It requires Poppler and a populated Tectonic cache.

The WorthWait demo uses sample data. JARVIS and NandedMart have screenshot previews. Keep unavailable links hidden until their destinations are public.
