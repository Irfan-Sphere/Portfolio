# Muhammad Irfan — Portfolio

A responsive, dependency-free portfolio website built with plain HTML, CSS, and JavaScript. It is ready to publish from GitHub to Vercel; no build command or package installation is required.

## Make it yours

1. Open `index.html` and replace **Your Name**, the initials, city, email address, project descriptions, and social links with your own details.
2. Replace the example project cards with your work. The current card artwork is made with CSS, so you can also replace each `.project-visual` with an image of your project.
3. Update the page title and description in the `<head>` of `index.html`.
4. Adjust the colors and typography near the top of `styles.css`.

Search for `Your Name`, `hello@example.com`, and the example project names to find the main placeholders.

## Portfolio images

Put your images in `pics/` (for example, `pics/profile.jpeg` and `pics/projects/goodwell.jpg`). The hero's 15-image tech and abstract gallery is stored locally in `pics/hero-gallery/`; its images are listed in `pics/hero-gallery/SOURCES.md`. Keep filenames lowercase and use paths relative to the project root in HTML. The `pic_guide/` folder contains personal instructions for adding images; it is excluded from Git so it will not be pushed to GitHub or deployed.

## Run locally

Open `index.html` in a browser. Use the ceiling-mounted pull cord in the top-left corner to switch between light and dark themes. For a local web server, use the VS Code Live Server extension or run:

```bash
npx serve .
```

## Publish with GitHub and Vercel

1. Create an empty repository on GitHub.
2. In this folder, initialize Git, add the files, commit them, and push to your GitHub repository:

   ```bash
   git init
   git add .
   git commit -m "Create portfolio website"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. Sign in to [Vercel](https://vercel.com/), choose **Add New → Project**, and import the GitHub repository.
4. Leave the framework preset as **Other**. Keep the build command and output directory empty; the site is served directly from the repository root.
5. Select **Deploy**. Future pushes to `main` will trigger a new deployment automatically.
