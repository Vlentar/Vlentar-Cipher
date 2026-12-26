// Runer
let runCipher = () => {
    hideError();
    const message = document.getElementById('inputText').value;
    const key = document.getElementById('secretKey').value.trim();
    const mode = document.getElementById('modeSelect').value;
    const lang = document.getElementById('langSelect').value;

    if (!message) {
        document.getElementById('outputText').value = '';
        return;
     }

    try {
        if (typeof vlentarCipher !== 'function') {
            throw new Error("Function not found !");
        }
        const result = vlentarCipher(message, key, mode, lang);
        document.getElementById('outputText').value = result;
        } catch (err) {
        showError(err.message || err);
        document.getElementById('outputText').value = '';
    }
}

// Generate random key
const real_alpha = [0,1,2,3,4,5,6,7,8,9,"a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];

let generateRandomKey = () => {
    const indices = [];
    let chars;
    let random_Key;
    for (let i = 0; i < 8; i++) {
	    let a = Math.floor(Math.random() * real_alpha.length);
	    indices.push(a);
        chars = indices.map((i) => real_alpha[i]);
        random_Key = chars.join("").toLowerCase();
    }
    document.getElementById('secretKey').value = random_Key;
    runCipher();
}

// Swapper
let swapText = () => {
    const outputVal = document.getElementById('outputText').value;
    if (outputVal) {
        document.getElementById('inputText').value = outputVal;
        const modeSelect = document.getElementById('modeSelect');
        modeSelect.value = modeSelect.value === 'E' ? 'D' : 'E';
        runCipher();
    }
}

// Copy text
let copyOutput = () => {
    const copyText = document.getElementById('outputText');
    if (!copyText.value) return;
    copyText.select();
    navigator.clipboard.writeText(copyText.value);
}

// Copy key
let copykey_Output = () => {
    const keyInput = document.getElementById('secretKey');
    if (!keyInput || !keyInput.value) return;
    console.log("Key was successfully copied:", keyInput.value);
    navigator.clipboard.writeText(keyInput.value);
}

// Lang & mode changer
let langChanger = () => {
    const hiddenInput = document.getElementById('langSelect');
    const box = document.getElementById('langBox');
            
    if (hiddenInput.value === 'UKR') {
        hiddenInput.value = 'EN';
        box.innerText = 'English (EN)';
    } else {
        hiddenInput.value = 'UKR';
        box.innerText = 'Українська (UKR)';
    }
    runCipher();
}

let modeChanger = () => {
    const hiddenInput = document.getElementById('modeSelect');
    const box = document.getElementById('modeBox');
    box.style.backgroundColor = '#830000';        

    if (hiddenInput.value === 'E') {
        hiddenInput.value = 'D';
        box.innerText = 'Decrypt (D)';
        box.style.backgroundColor = '#73a1ff';
    } else {
        hiddenInput.value = 'E';
        box.innerText = 'Encrypt (E)';
        box.style.backgroundColor = '#ff1173';
    }
    runCipher();
}

// Errors
let showError = (msg) => {
    const banner = document.getElementById('errorBanner');
    banner.innerText = msg;
    banner.style.display = 'block';
}

let hideError = () => {
    const banner = document.getElementById('errorBanner');
    banner.style.display = 'none';
}

window.onload = runCipher;