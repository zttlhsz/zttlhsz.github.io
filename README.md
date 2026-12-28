# zttlhsz Portfolio

A personal portfolio website showcasing the web applications and automation projects of Attila, a Global Business Data Analyst based in Hungary.

The site is implemented as a lightweight static website with plain HTML, JavaScript, CSS, and SASS. It runs directly on GitHub Pages and uses JavaScript modules to load reusable templates and project content.

## Projects

### European Documentation

A browser-based archive interface for overcoming SharePoint data-retention and list limitations.

- Parses source XLSX files directly in the browser
- Recreates SharePoint-style forms and list layouts
- Supports client-side searching and filtering
- Includes light and dark themes
- Provides exportable record subsets
- Bidirectional Excel synchronization is currently in development

Live project: [European Documentation](https://zttlhsz.github.io/europeandocumentationarchive)

### genX

A centralized manufacturing and order-fulfillment platform designed to remove data fragmentation across multiple systems.

- Aggregates order and factory data into one interface
- Uses static source files as a foundation
- Targets a backend database and indexed document repository

## Features

- Responsive portfolio layout
- Reusable header, footer, and section templates
- Dynamic project detail pages
- URL-based project routing with `?project=<id>`
- Project cards with descriptions and live links
- SASS source files with compiled CSS output
- Remix Icons and favicon support

## Technology

- HTML5
- CSS3
- JavaScript ES modules
- SASS
- [Remix Icon](https://remixicon.com/)
- GitHub Pages

## Project Structure

```text
.
|-- index.html                 # Main application page
|-- content/
|   |-- projects.html          # Portfolio project cards
|   |-- header.html            # Alternate header content
|   |-- footer.html            # Alternate footer content
|   `-- pages/
|       |-- eudoc.html         # European Documentation detail page
|       `-- genx.html          # genX detail page
|-- theme/
|   |-- css/                   # Compiled CSS and source map
|   |-- javascript/
|   |   |-- app.js             # Application entry point
|   |   |-- index.js           # Content loader and site initialization
|   |   `-- pages.js           # Project detail page loader
|   |-- sass/                  # SASS source organized by base, layout, and utilities
|   |-- template/
|   |   |-- header.html
|   |   |-- footer.html
|   |   `-- sections.html
|   `-- images/                # Favicons, hero image, and project screenshots
`-- LICENSE
```

## Run Locally

Because the site loads HTML and JavaScript modules with `fetch`, serve it through an HTTP server rather than opening `index.html` directly.

For example, with VS Code:

1. Open the project folder in VS Code.
2. Install a local server extension such as Live Server.
3. Open `index.html`.
4. Use **Open with Live Server**.

You can also use Python's built-in server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy to GitHub Pages

1. Push the repository to GitHub.
2. Open **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the branch containing `index.html` and the `/` (root) folder.
5. Save the settings and wait for GitHub Pages to publish the site.

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.
