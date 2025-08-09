 const slider = document.getElementById('length-slider');
    const valueSpan = document.getElementById('length-value');

    function updateSliderBackground(slider) {
      const max = slider.max;
      const val = slider.value;
      const percent = (val / max) * 100;

      slider.style.background = `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${percent}%, #374151 ${percent}%, #374151 100%)`;
    }

    slider.addEventListener('input', () => {
      valueSpan.textContent = slider.value;
      updateSliderBackground(slider);
    });

    // Initial background fill
    updateSliderBackground(slider);

    const passwordlength = document.getElementById('length-value');
    const generatePasswordButton = document.getElementById('generate-password');
    const passwordDisplay = document.getElementById('password-input');
    const copyButton = document.getElementById('copy-button');
    const copiedMsg = document.getElementById('copied-msg');

    // Get individual checkboxes
    const lowercaseCheckbox = document.getElementById('lowercase');
    const uppercaseCheckbox = document.getElementById('uppercase');
    const numbersCheckbox = document.getElementById('numbers');
    const symbolsCheckbox = document.getElementById('symbols');

    const character = {
      uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
      lowercase: "abcdefghijklmnopqrstuvwxyz",
      numbers: "0123456789",
      symbols: "!@#$%^&*()_+-=?><';:}{[]|\\`~",
    };

    function generatePassword() {
      let password = "";
      let length = parseInt(passwordlength.textContent);
      let selectedChars = "";

      // Check which options are selected and build character set
      if (lowercaseCheckbox.checked) {
        selectedChars += character.lowercase;
      }
      if (uppercaseCheckbox.checked) {
        selectedChars += character.uppercase;
      }
      if (numbersCheckbox.checked) {
        selectedChars += character.numbers;
      }
      if (symbolsCheckbox.checked) {
        selectedChars += character.symbols;
      }

      // Check if any option is selected and length is valid
      if (selectedChars === "" || length === 0) {
        alert("Please select at least one character type and set password length!");
        return;
      }

      // Generate password
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * selectedChars.length);
        password += selectedChars[randomIndex];
      }

      // Display the generated password
      passwordDisplay.value = password;
    }

    // Get strength indicator elements
    const strengthBars = document.querySelectorAll('.strength-bar');
    const strengthText = document.querySelector('.strength-text');

    function calculatePasswordStrength() {
      const length = parseInt(passwordlength.textContent);
      let score = 0;
      let strengthLevel = '';
      let strengthColor = '';

      // Check length
      if (length >= 8) score += 1;
      if (length >= 12) score += 1;
      if (length >= 16) score += 1;

      // Check character types
      if (lowercaseCheckbox.checked) score += 1;
      if (uppercaseCheckbox.checked) score += 1;
      if (numbersCheckbox.checked) score += 1;
      if (symbolsCheckbox.checked) score += 1;

      // Determine strength level and color
      if (score <= 2) {
        strengthLevel = 'WEAK';
        strengthColor = '#ef4444'; // red
      } else if (score <= 4) {
        strengthLevel = 'FAIR';
        strengthColor = '#f59e0b'; // orange
      } else if (score <= 6) {
        strengthLevel = 'GOOD';
        strengthColor = '#eab308'; // yellow
      } else {
        strengthLevel = 'STRONG';
        strengthColor = '#22c55e'; // green
      }

      // Update strength bars
      strengthBars.forEach((bar, index) => {
        if (index < Math.ceil(score / 2)) {
          bar.style.backgroundColor = strengthColor;
          bar.style.borderColor = strengthColor;
        } else {
          bar.style.backgroundColor = 'transparent';
          bar.style.borderColor = 'white';
        }
      });

      // Update strength text if it exists
      if (strengthText) {
        strengthText.textContent = strengthLevel;
        strengthText.style.color = strengthColor;
      }
    }

    function generatePassword() {
      let password = "";
      let length = parseInt(passwordlength.textContent);
      let selectedChars = "";

      // Check which options are selected and build character set
      if (lowercaseCheckbox.checked) {
        selectedChars += character.lowercase;
      }
      if (uppercaseCheckbox.checked) {
        selectedChars += character.uppercase;
      }
      if (numbersCheckbox.checked) {
        selectedChars += character.numbers;
      }
      if (symbolsCheckbox.checked) {
        selectedChars += character.symbols;
      }

      // Check if any option is selected and length is valid
      if (selectedChars === "" || length === 0) {
        alert("Please select at least one character type and set password length!");
        return;
      }

      // Generate password
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * selectedChars.length);
        password += selectedChars[randomIndex];
      }

      // Display the generated password
      passwordDisplay.value = password;

      // Show copy button when password is generated
      copyButton.style.opacity = '1';
      copyButton.style.visibility = 'visible';

      // Update strength indicator
      calculatePasswordStrength();
    }

    // Copy password function
    function copyPassword() {
      if (passwordDisplay.value) {
        passwordDisplay.select();
        passwordDisplay.setSelectionRange(0, 99999);
        navigator.clipboard.writeText(passwordDisplay.value).then(() => {
          // Show "Copied!" message
          copiedMsg.style.opacity = '1';

          // Change icon to checkmark and green
          const icon = copyButton.querySelector('i');
          icon.className = 'fa-solid fa-check text-green-500 text-md';

          // Hide "Copied!" after 2 seconds and reset icon to blue copy
          setTimeout(() => {
            copiedMsg.style.opacity = '0';
            icon.className = 'fa-solid fa-copy text-blue-500 text-lg hover:text-blue-400';
          }, 2000);
        }).catch(() => {
          document.execCommand('copy');
          alert('Password copied to clipboard!');
        });
      }
    }

    // Add event listeners
    generatePasswordButton.addEventListener('click', generatePassword);
    
    // Update strength when slider or checkboxes change
    slider.addEventListener('input', calculatePasswordStrength);
    lowercaseCheckbox.addEventListener('change', calculatePasswordStrength);
    uppercaseCheckbox.addEventListener('change', calculatePasswordStrength);
    numbersCheckbox.addEventListener('change', calculatePasswordStrength);
    symbolsCheckbox.addEventListener('change', calculatePasswordStrength);

    // Initial strength calculation
    calculatePasswordStrength();



