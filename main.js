/* 
   ========================================
    V L E N T A R ' S   C I P H E R   v2.5
   ========================================
   Main JS-file
*/

// === Main func ===
const VCipher = (mInput, keyInput, modeInput, langInput) => {
    const real_alpha = "0123456789abcdefghijklmnopqrstuvwxyz";
    const lang = langInput || "UKR";
    const alpha = (lang === "UKR")
        ? "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ0123456789!?%$ "
        : "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?%$ ";

    const distance = alpha.length;
    const array = [];
    const m = (mInput || "").toUpperCase();
    let last_letter = "";
    let row_l = 1;

    // Mode menu
    const mode = (modeInput || "").toUpperCase();
    if (m.length < 3) {
        throw new Error("Minimum 3 symbols!");
    }

    const key = (keyInput || "").trim().toLowerCase();
    if (key.length !== 8) {
        throw new Error("Key must have length exactly 8 symbols!");
    }

    // Change number to code
    const start_code = [];
    for (const el of key) {
        const idx = real_alpha.indexOf(el);
        if (idx === -1) {
            throw new Error("Key must contain only numbers 0-9 and letters a-z!");
        }
        start_code.push(idx);
    }

    // Palindrome code
    const reverted = [...start_code].reverse();
    reverted.shift();
    reverted.pop();
    const Palindrom_code = start_code.concat(reverted);

    // Main program
    for (let d = 0; d < m.length; d++) {
        const s = m[d];

        // Terc check
        if (s === last_letter) {
            row_l++;
            if (row_l === 3) {
                throw new Error("Wrong message ! Mistake: Terc.");
            }
        } else {
            row_l = 1;
        }
        last_letter = s;

        const index = alpha.indexOf(s);
        if (index === -1) {
            array.push(s);
            continue;
        }

        const k = Palindrom_code[d % Palindrom_code.length];

        if (mode === "E" || mode === "Е") {
            const new_Symbol = (index + k) % distance;
            array.push(alpha[new_Symbol]);
        } else if (mode === "D" || mode === "В") {
            let new_Symbol = (index - k) % distance;
            if (new_Symbol < 0) new_Symbol += distance;
            array.push(alpha[new_Symbol]);
        }
    }

    // Check lang
    if (array.join("") === m) {
        const next_lang = (lang === "UKR") ? "EN" : "UKR";
        throw new Error(`Wrong language ! Try input your message in ${next_lang}.`);
    }

    return array.join("");
}