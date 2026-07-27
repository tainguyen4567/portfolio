# Resume update

The portfolio already contains a safe placeholder for the future resume.

When the resume is ready:

1. Export it as a PDF named `Nguyen-Tan-Tai-Resume.pdf`.
2. Copy the PDF into the `public` folder.
3. Open `src/portfolioConfig.js`.
4. Change `isAvailable: false` to `isAvailable: true`.
5. Run `npm run build` to verify the update.

The Hero button will automatically change from **Resume coming soon** to
**Download resume**. The button will download the PDF without requiring another
layout change.
