# M Y, a personal blog

The site at https://meshalyafei.github.io/. GitHub builds it again each time a file changes, which takes a minute or two.

## Write a post

1. [Create a new file in `_posts`](https://github.com/meshalyafei/meshalyafei.github.io/new/main/_posts).
2. Name it with the date and a short title, such as `2027-01-15-my-first-circuit.md`.
3. Copy the text of `_drafts/example-post.md` into it and change the words. The topic can be `Electronics`, `Books`, or left out.
4. For a post written in Arabic, add the line `lang: ar` under the title, so it reads right to left.
5. Press **Commit changes**.

A post with a future date stays hidden until the site is next built after that date.
This repository is public, so anyone can read every file in it, including drafts.

## Change other things

- Project names, links and notes: `_data/projects.yml`, with the Arabic on the `_ar` lines
- Other words: each `include t.html` holds the English, then the Arabic
- Colours: the top of `assets/style.css`
- The name at the top: `title` in `_config.yml`
