# PDF Merger Web App

A client-side PDF merger web application built with React. Upload, reorder, and merge multiple PDF files completely in your browser - no server required!

![PDF Merger Screenshot](https://img.shields.io/badge/React-18.2.0-blue)
![PDF Lib](https://img.shields.io/badge/pdf--lib-1.17.1-green)

## Features

✨ **Core Features**

- 📤 Upload multiple PDF files
- 🔄 Drag-and-drop file upload
- 📋 Display list of uploaded files with file names and page counts
- ↕️ Reorder PDFs using drag-and-drop or move up/down buttons
- 🗑️ Remove individual files
- 📦 Merge all PDFs into a single file
- ⬇️ Download merged PDF
- ⏳ Loading indicator during merge process

🎯 **Bonus Features**

- 📊 Total page count display
- 📁 File size display
- 🛡️ PDF validation (only accepts PDF files)
- ⚠️ Error handling for invalid files and merge failures
- 🎨 Clean, responsive UI
- 🔒 100% client-side processing (your files never leave your device)

## Tech Stack

- **React** 18.2.0 - UI framework
- **pdf-lib** 1.17.1 - PDF manipulation library
- **CSS3** - Custom styling with gradient design
- **HTML5** - Drag and drop API

## Installation

### Prerequisites

Make sure you have the following installed:

- Node.js (version 14 or higher)
- npm (comes with Node.js)

### Step 1: Clone or Navigate to the Repository

```bash
cd pdf-merger
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:

- react
- react-dom
- react-scripts
- pdf-lib

### Step 3: Start the Development Server

```bash
npm start
```

The app will open automatically in your default browser at `http://localhost:3000`

## Usage

1. **Upload PDFs**: Click the upload area or drag and drop PDF files
2. **Reorder Files**:
   - Drag and drop files to reorder them
   - Use ▲ and ▼ buttons to move files up or down
3. **Remove Files**: Click the × button on any file to remove it
4. **Merge PDFs**: Click "Download Merged PDF" to merge and download
5. **Clear All**: Click "Clear All" to remove all files and start over

## Build for Production

To create an optimized production build:

```bash
npm run build
```

This creates a `build` folder with optimized files ready for deployment.

## Deployment

You can deploy this app to any static hosting service:

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm install -g netlify-cli
netlify deploy
```

### GitHub Pages

Add to `package.json`:

```json
"homepage": "https://yourusername.github.io/pdf-merger"
```

Then run:

```bash
npm install --save-dev gh-pages
npm run build
npx gh-pages -d build
```

## Project Structure

```
pdf-merger/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── FileUpload.js   # Drag-and-drop upload component
│   │   └── FileList.js     # File list with reordering
│   ├── App.js              # Main application component
│   ├── App.css             # Styles
│   └── index.js            # Entry point
├── package.json
└── README.md
```

## How It Works

1. **File Upload**: Uses HTML5 File API to read files from user's device
2. **PDF Validation**: Checks file type and attempts to load with pdf-lib
3. **Page Counting**: Uses pdf-lib to count pages in each PDF
4. **Reordering**: Implements drag-and-drop using native HTML5 Drag and Drop API
5. **Merging**: Uses pdf-lib to:
   - Create a new PDF document
   - Copy all pages from each PDF in order
   - Combine into a single PDF
6. **Download**: Creates a Blob URL and triggers download

## Browser Support

This app works in all modern browsers that support:

- ES6+ JavaScript
- HTML5 File API
- HTML5 Drag and Drop API
- Async/Await

Tested on:

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Security & Privacy

🔒 **All PDF processing happens entirely in your browser**

- No files are uploaded to any server
- No data is stored or transmitted
- Your PDFs remain completely private

## Troubleshooting

### Issue: App won't start

**Solution**: Make sure you have Node.js installed and run `npm install`

### Issue: PDF won't merge

**Solution**:

- Ensure all uploaded files are valid PDFs
- Some encrypted or password-protected PDFs may not work
- Try uploading the files one at a time

### Issue: Performance issues with large PDFs

**Solution**:

- The app processes everything in-browser, so very large PDFs may be slow
- Try merging fewer files at once
- Close other browser tabs to free up memory

## Future Enhancements

- 🖼️ PDF thumbnail previews
- 🔍 Page range selection (merge specific pages)
- 🔄 Rotate individual pages
- 📄 Split PDFs
- 💾 Save project state
- 🌙 Dark mode

## Contributing

Contributions are welcome! Feel free to:

- Report bugs
- Suggest new features
- Submit pull requests

## License

This project is open source and available under the MIT License.

## Acknowledgments

- [pdf-lib](https://pdf-lib.js.org/) - Amazing PDF manipulation library
- React team for the awesome framework
- All contributors and users

---

Made with ❤️ using React and pdf-lib
