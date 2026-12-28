# Derick Yang

[derickyang.com](https://derickyang.com/) forwards to [dyang108.github.io](https://dyang108.github.io/). GitHub Pages builds the root of `master` with its hosted Jekyll environment.

## Local preview

Use Ruby 3.4 and Bundler. Run these commands from the repository root.

```sh
bundle install
bundle exec jekyll serve
```

Open http://localhost:4000. Run `bundle exec jekyll build` to generate the static site in `_site/`.

## Editing

The introduction lives in `index.html`, shared project descriptions in `_includes/projects.html`, and articles in `_posts`. Keep published dates and slugs stable because they determine the URLs. Search uses the JSON index generated from the posts at build time.
