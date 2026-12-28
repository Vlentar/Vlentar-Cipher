/* 
   ========================================
    V L E N T A R ' S   C I P H E R   v2.5
   ========================================
   Functional JS-File
*/

const real_alpha = [0,1,2,3,4,5,6,7,8,9,"a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z"];
const output_El = document.getElementById('outputText');
const counterEl = document.getElementById('charCount');

// Runer
let runCipher = () => {
    clearLoading();
    hideError();

    const m = document.getElementById('inputText').value;
    const key = document.getElementById('secretKey').value.trim();
    const mode = document.getElementById('modeSelect').value;
    const lang = document.getElementById('langSelect').value;

    if (!m) {
        if (output_El) output_El.value = '';
        return;
    }

    try {
        if (typeof VCipher !== 'function') {
            throw new Error("Function not found !");
        }
        const result = VCipher(m, key, mode, lang);
        if (output_El) output_El.value = result;
    } catch (error) {
        showError(error.message || error);
        if (output_El) output_El.value = '';
    }
}

// Generate random key
let generateRandomKey = () => {
    const key_array = [];
    let random_Key = "";
    for (let i = 0; i < 8; i++) {
        let a = Math.floor(Math.random() * real_alpha.length);
        key_array.push(a);
    }
    random_Key = key_array.map((i) => real_alpha[i]).join("").toLowerCase();
    document.getElementById('secretKey').value = random_Key;

    // return origin
    clearLoading();
    hideError();
    if (output_El) output_El.value = '';
}

// Swapper
let swapText = () => {
    const output_Value = document.getElementById('outputText').value;
    if (output_Value) {
        document.getElementById('inputText').value = output_Value;
        const modeSelect = document.getElementById('modeSelect');
        modeSelect.value = modeSelect.value === 'E' ? 'D' : 'E';
        runCipherNow();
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
    navigator.clipboard.writeText(keyInput.value);
}

// Lang & mode changer
let langChanger = () => {
    const langInput = document.getElementById('langSelect');
    const box = document.getElementById('langBox');
            
    if (langInput.value === 'UKR') {
        langInput.value = 'EN';
        box.innerText = 'English (EN)';
    } else {
        langInput.value = 'UKR';
        box.innerText = 'Українська (UKR)';
    }
    runCipherNow();
}

let modeChanger = () => {
    const modeInput = document.getElementById('modeSelect');
    const box = document.getElementById('modeBox');
    box.style.backgroundColor = '#830000';        

    if (modeInput.value === 'E') {
        modeInput.value = 'D';
        box.innerText = 'Decrypt (D)';
        box.style.backgroundColor = '#73a1ff';
    } else {
        modeInput.value = 'E';
        box.innerText = 'Encrypt (E)';
        box.style.backgroundColor = '#ff1173';
    }
    runCipherNow();
}

// Count symbols
function symbol_Count() {
    const inputEl = document.getElementById('inputText');
    if (!inputEl || !counterEl) return;
    
    const len = inputEl.value.length;
    if (len === 1) {
        counterEl.textContent = "1 symbol";
    } else {
        counterEl.textContent = `${len} symbols`;
    }
}

// Errors
let showError = (Emessage) => {
    const banner = document.getElementById('errorBanner');
    if (!banner) return;
    banner.innerText = Emessage;
    banner.style.display = 'block';
    counterEl.textContent = `0 symbols`;
}

let hideError = () => {
    const banner = document.getElementById('errorBanner');
    if (!banner) return;
    banner.style.display = 'none';
}


// === Loading && Timeout ===
let timer = 0;
let timer_type = [];

// Loading
function LoadingText(text) {
    if (!output_El) return;
    output_El.value = text;
}

function clearLoading() {
    clearTimeout(timer);
    timer = 0;
    timer_type.forEach((time) => clearTimeout(time));
    timer_type = [];
}

// setTimeOut
function setTimeOut(d = 4000) {
    clearLoading();
    hideError();
    LoadingText('? ? ?');

    if (d > 1000) {
        timer_type.push(setTimeout(() => LoadingText('. ? ?'), 1000));
    }
    
    if (d > 2000) {
        timer_type.push(setTimeout(() => LoadingText('. . ?'), 2000));
    }

    if (d > 3000) {
        timer_type.push(setTimeout(() => LoadingText('. . .'), 3000));
    }

    timer = setTimeout(() => {runCipher()}, d);
}

function runCipherNow() {
    clearLoading();
    runCipher();
}

// bind Enter-key
function binds() {
    const input_El = document.getElementById('inputText');
    const key_El = document.getElementById('secretKey');

    // Start process (E)
    if (input_El) {
        input_El.addEventListener('input', () => {
            if (typeof symbol_Count === 'function') symbol_Count();
        })

        input_El.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                setTimeOut(4000);
            }
        })
    }

    if (key_El) {
        key_El.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                setTimeOut(4000);
            }
        })
    }


    // Randomize ? enter (R)
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        const active = document.activeElement;
        const isTyping = active && (
            active.tagName === 'TEXTAREA' ||
            active.tagName === 'INPUT' ||
            active.isContentEditable
        );
        if (isTyping) return;

        if (e.key === 'r' || e.key === 'R' || e.key === 'к' || e.key === 'К') {
            e.preventDefault();
            generateRandomKey();
            return;
        }

        if (e.key === 'Enter') {
            e.preventDefault();
            setTimeOut(4000);
        }
    })
}

window.addEventListener('DOMContentLoaded', () => {
    binds();
    if (typeof symbol_Count === 'function') symbol_Count();
    runCipherNow();
})