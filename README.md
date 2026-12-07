# CSV to JSON Converter

Convert CSV with quoted fields and multiline cells to JSON locally in your browser.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Convert to JSON** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Use comma-separated input with a unique header row. Quoted commas, escaped quotes and multiline cells are supported. Values stay as strings to preserve leading zeros and identifiers.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

## License

MIT. See [LICENSE](LICENSE).
