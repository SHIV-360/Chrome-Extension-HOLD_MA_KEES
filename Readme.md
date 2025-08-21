# Hold-Ma-Keys

A Chrome extension for generating, saving, and retrieving secure passwords with a modern purple-white UI. Passwords are encrypted and stored locally using Chrome's `chrome.storage.local`.

## CREATE PASSWORD
![create Screenshot](create.png)

## FETCH PASSWORD
![fetch Screenshot](fetch.png)

## Features
- **Password Generation**: Create strong, random passwords with letters, numbers, and symbols.
- **Secure Storage**: Save encrypted passwords locally with AES encryption (CryptoJS).
- **Password Retrieval**: Search and display saved passwords with a copyable interface.
- **Modern UI**: Purple-white theme with a clean, responsive design.

## Prerequisites
- Google Chrome browser
- `crypto-js.min.js` (included or downloadable from [CDN](https://cdnjs.cloudflare.com/ajax/libs/crypto-js/4.1.1/crypto-js.min.js))

## Installation
1. Clone or download this repository:
   ```bash
   git clone https://github.com/SHIV-360/Chrome-Extension-HOLD_MA_KEES.git
   ```
2. Ensure `crypto-js.min.js` is in the project folder.
3. Open Chrome and go to `chrome://extensions/`.
4. Enable "Developer mode" (top-right toggle).
5. Click "Load unpacked" and select the project folder.
6. Then "pin" the extension for easy access 

## Usage
1. **Open the Popup**:
   - Click the extension icon in Chrome's toolbar.
2. **Generate a Password**:
   - Click "Generate" to create a random password (copied to clipboard).
3. **Save a Password**:
   - Enter website, email/username, and password.
   - Click "Save Password" to store encrypted credentials.
4. **Retrieve a Password**:
   - Enter a website and click "Search".
   - View email and password in the result box.
   - Click "Copy Password" to copy the password to clipboard.

## File Structure
- `manifest.json`: Extension configuration.
- `popup.html`: Popup UI with purple-white theme.
- `popup.css`: Styling for the popup (logo on left, title on right).
- `popup.js`: Logic for password generation, encryption, and storage.
- `content.js`: Detects password fields and injects a trigger button.
- `background.js`: Handles messages for popup triggering.
- `crypto-js.min.js`: CryptoJS library for AES encryption.
- `logo.png`: Extension logo (90x90px).

## Security Notes
- Passwords are encrypted with AES using a hardcoded `"secret-key"` (in `popup.js`).
- **For production**: Replace `"secret-key"` with a user-provided key for security.
- Data is stored in `chrome.storage.local`, accessible only by the extension.

## Debugging
1. Open DevTools (`Right-click in popup > Inspect`).
2. Check Console for errors (e.g., `CryptoJS is not loaded` or storage issues).
3. Verify storage in **Application > Local Storage > chrome-extension://<extension-id>**.
4. Test content script on login pages (e.g., instagram.com) for password field detection.

## Known Limitations
- Hardcoded encryption key requires manual update for security.

## Contributing
1. Fork the repository.
2. Create a feature branch (`git checkout -b feature-name`).
3. Commit changes (`git commit -m "Add feature"`).
4. Push to the branch (`git push origin feature-name`).
5. Open a pull request.

## Acknowledgments
- Built with [CryptoJS](https://cdnjs.com/libraries/crypto-js) for encryption.
- Inspired by simple, secure password management needs.

---
