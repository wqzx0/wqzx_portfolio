# WQZX0 · Portfolio

My personal portfolio for cybersecurity and development projects. It features tools for network diagnostics, TLS certificate checks, and file integrity monitoring, along with a short bio and links to my other profiles.

Built with HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Run locally

```sh
git clone https://github.com/wqzx0/wqzx_portfolio.git
cd wqzx_portfolio
```

Open [index.html](./index.html) in a browser. The profile picture loads from GitHub and requires an internet connection.

## Customize

| File | What to edit |
| --- | --- |
| [index.html](./index.html) | Page title, profile picture, introduction, and bio |
| [css/style.css](./css/style.css) | Colors, typography, background, and layout |
| [js/script.js](./js/script.js) | Featured projects and contact links |

To add a project, insert an object like this into the `projects` array in [js/script.js](./js/script.js).

```js
{
    title: "My project",
    year: "2026",
    description: "A short description of what the project does.",
    tags: ["python", "security"],
},
```

Cards appear in array order. Put a project first to feature it at the top. To update the **Connect** section, edit the `label` and `url` fields in `contactLinks`.
