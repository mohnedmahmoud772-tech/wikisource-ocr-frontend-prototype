# Wikisource OCR Frontend Prototype

This is a Frontend prototype for the OCR (Optical Character Recognition) project on Wikisource, prepared for GSoC 2026.

## Features

- Page selection interface with checkboxes.
- Start OCR button (dummy, does not connect to the real OCR backend).
- Display of converted text using **mock data**.
- Loader / progress bar to simulate processing.
- Simple and clean UI/UX using HTML, CSS, and JavaScript.

## Technologies Used

- HTML
- CSS
- JavaScript

## Mock Data

This prototype uses **mock data** to simulate OCR results. No backend or MediaWiki API is used. Example of mock data:

```javascript
const mockPages = [
  { pageNumber: 1, text: "This is the converted text of page 1." },
  { pageNumber: 2, text: "This is the converted text of page 2." },
  { pageNumber: 3, text: "This is the converted text of page 3." }
];
