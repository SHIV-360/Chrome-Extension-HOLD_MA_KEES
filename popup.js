// Password Generator
function generatePassword() {
  const letters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numbers = '0123456789';
  const symbols = '!#$%&()*+';
  
  const passwordLetters = Array.from({ length: Math.floor(Math.random() * 3) + 8 }, () => letters[Math.floor(Math.random() * letters.length)]);
  const passwordSymbols = Array.from({ length: Math.floor(Math.random() * 3) + 2 }, () => symbols[Math.floor(Math.random() * symbols.length)]);
  const passwordNumbers = Array.from({ length: Math.floor(Math.random() * 3) + 2 }, () => numbers[Math.floor(Math.random() * numbers.length)]);
  
  const passwordList = [...passwordLetters, ...passwordSymbols, ...passwordNumbers].sort(() => Math.random() - 0.5);
  const password = passwordList.join('');
  
  document.getElementById('password').value = password;
  navigator.clipboard.writeText(password);
  document.getElementById('result').style.display = 'none'; // Hide result
  alert('Password copied to clipboard!');
}

// Save Password
function savePassword() {
  try {
    if (typeof CryptoJS === 'undefined') {
      console.error('CryptoJS is not loaded');
      alert('Error: CryptoJS library missing');
      return;
    }

    const website = document.getElementById('website').value.trim().toLowerCase();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    
    console.log('Input:', JSON.stringify({ website, email, password }, null, 2));
    
    if (!website || !password) {
      console.warn('Validation failed: Empty website or password');
      alert('Please fill in all fields.');
      return;
    }
    
    const encryptedPassword = CryptoJS.AES.encrypt(password, 'secret-key').toString();
    console.log('Encrypted password:', encryptedPassword);
    
    const data = { [website]: { email, password: encryptedPassword } };
    console.log('Data to save:', JSON.stringify(data, null, 2));
    
    chrome.storage.local.get('passwords', (result) => {
      if (chrome.runtime.lastError) {
        console.error('Storage get error:', chrome.runtime.lastError);
        alert('Error reading storage');
        return;
      }
      
      const passwords = result.passwords || {};
      console.log('Existing passwords:', JSON.stringify(passwords, null, 2));
      
      passwords[website] = data[website];
      
      chrome.storage.local.set({ passwords }, () => {
        if (chrome.runtime.lastError) {
          console.error('Storage set error:', chrome.runtime.lastError);
          alert('Error saving to storage');
          return;
        }
        console.log('Saved successfully:', JSON.stringify(passwords, null, 2));
        
        chrome.storage.local.get('passwords', (verify) => {
          if (chrome.runtime.lastError) {
            console.error('Storage verify error:', chrome.runtime.lastError);
            return;
          }
          console.log('Storage after save:', JSON.stringify(verify.passwords, null, 2));
        });
        
        document.getElementById('result').style.display = 'none'; // Hide result
        alert('Details saved successfully!');
        document.getElementById('website').value = '';
        document.getElementById('password').value = '';
      });
    });
  } catch (error) {
    console.error('SavePassword error:', error.message, error.stack);
    alert('Error saving password: ' + error.message);
  }
}

// Search Password
function searchPassword() {
  try {
    const website = document.getElementById('website').value.trim().toLowerCase();
    
    if (!website) {
      console.warn('Search: No website entered');
      alert('Please enter a website name.');
      return;
    }
    
    chrome.storage.local.get('passwords', (result) => {
      if (chrome.runtime.lastError) {
        console.error('Search storage error:', chrome.runtime.lastError);
        alert('Error reading storage');
        return;
      }
      
      const passwords = result.passwords || {};
      console.log('Search passwords:', JSON.stringify(passwords, null, 2));
      
      const resultDiv = document.getElementById('result');
      const resultText = document.getElementById('result-text');
      
      if (passwords[website]) {
        const decryptedPassword = CryptoJS.AES.decrypt(passwords[website].password, 'secret-key').toString(CryptoJS.enc.Utf8);
        console.log('Decrypted password:', decryptedPassword);
        resultText.textContent = `Email: ${passwords[website].email}\nPassword: ${decryptedPassword}`;
        resultDiv.style.display = 'block';
        
        // Add copy button functionality
        document.getElementById('copy-result').onclick = () => {
          navigator.clipboard.writeText(decryptedPassword);
          alert('Password copied to clipboard!');
        };
      } else {
        resultText.textContent = 'No details found for the website.';
        resultDiv.style.display = 'block';
      }
    });
  } catch (error) {
    console.error('SearchPassword error:', error.message, error.stack);
    alert('Error searching password: ' + error.message);
  }
}

// Event Listeners
document.getElementById('generate').addEventListener('click', generatePassword);
document.getElementById('add').addEventListener('click', savePassword);
document.getElementById('search').addEventListener('click', searchPassword);