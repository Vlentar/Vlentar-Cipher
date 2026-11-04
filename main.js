/* 
   ========================================
    V L E N T A R ' S   C I P H E R   v2.4
   ========================================
   
   P.s Unbreakeble 8-digit-key UA/EN condition. Limit, Double-terc & repeat checker
   Created on 2026-11-01
   
   ==========================================
   Description
   Alphabet-table (UA)
   А  Б  В   Г  Ґ  Д  Е  Є  Ж  З  И  І
   00 01 02 03 04 05 06 07 08 09 10 11

   Ї   Й  К  Л  М  Н  О  П  Р  С  Т  У
   12 13 14 15 16 17 18 19 20 21 22 23

   Ф  Х  Ц  Ч   Ш  Щ  Ь  Ю  Я  0  1  2
   24 25 26 27 28 29 30 31 32 33 34 35

   3  4  5  6   7  8  9  !  ?  %  $ SPACE 
   36 37 38 39 40 41 42 43 44 45 46 47
   
   ==========================================
   Alphabet-table (EN)
   
   A  B  C  D  E  F  G  H  I  J  K
   00 01 02 03 04 05 06 07 08 09 10
   
   L  M  N  O  P  Q  R  S  T  U
   11 12 13 14 15 16 17 18 19 20
   
   V  W  X  Y  Z  0  1  2  3  4
   21 22 23 24 25 26 27 28 29 30
   
   5  6  7  8  9  !  ?  %  $  SPACE 
   31 32 33 34 35 36 37 38 39 40
*/

let vlentarCipher = (messageInput, keyInput, modeInput, langInput) => {
    let lang = langInput || "UKR";
    let alpha = (lang === "UKR") 
        ? "АБВГҐДЕЄЖЗИІЇЙКЛМНОПРСТУФХЦЧШЩЬЮЯ0123456789!?%$ " 
        : "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?%$ ";

    const distance = alpha.length;
    const array = [];
    let m = messageInput.toUpperCase();
    let last_letter = "";
    let row_l = 1;
    let row_l_count = 0;

    let mode = modeInput.toUpperCase();
    if (mode !== "E" && mode !== "D") {
        throw new Error("Wrong mode !");
    }

    if (m.length < 3) {
        throw new Error("Minimum 3 symbols!");
    }

    window.key = keyInput;
    if (!window.key || window.key.length !== 8 || isNaN(Number(window.key))) {
        throw new Error("Key must have length 8 symbols!");
    }

    // Palindrome code
    const start_code = key.split('').map(Number);
    let reverted = [...start_code].reverse();
    reverted.shift(); 
    reverted.pop();
    const Palindrom_code = start_code.concat(reverted);

    // Main program
    for (let d = 0; d < m.length; d++) {
        let s = m[d];

        // Terc & double-terc check
        if (s === last_letter) {
            row_l++;
            if (row_l === 3) {
                row_l_count++;
                if (row_l_count >= 2) {
                    throw new Error("Wrong message ! Mistake: Double-Terc.");
                }
            }
            if (row_l === 4) {
                throw new Error("Wrong message ! Mistake: Terc.");
            }
        } else {
            row_l = 1;
        }
        last_letter = s; 

        let index = alpha.indexOf(s);
        if (index === -1) {
            continue;
        }

        let k = Palindrom_code[d % Palindrom_code.length]; 

        // E / D
        if (mode === "E" || mode === "Е") {
            let new_Symbol = (index + k) % distance;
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
        throw new Error(`Wrong language ! Try your message in ${next_lang}.`);
    }

    return array.join("");
}