// const binaryMap = {
//     'A': "1101", 'B': "10110", 'C': "0001", 'D': "0110", 'E': "111",
//     'F': "00101", 'G': "01001", 'H': "00001", 'I': "1010", 'J': "010000",
//     'K': "10001", 'L': "0111", 'M': "11000", 'N': "1001", 'O': "0011",
//     'P': "11101", 'Q': "11001", 'R': "10000", 'S': "01101", 'T': "0101",
//     'U': "10111", 'V': "000001", 'W': "10101", 'X': "001001", 'Y': "0100001",
//     'Z': "11100", ' ': "00000"
// };

// const reverseBinaryMap = Object.fromEntries(Object.entries(binaryMap).map(([letter, code]) => [code, letter]));

// function binaryToText(binary) {
//     return binary.split(' ').map(bin => reverseBinaryMap[bin] || '?').join('');
// }

// function convertBinary() {
//     const input = document.getElementById("input").value;
//     const output = document.getElementById("output");
//     output.value = binaryToText(input);
// }

// function toggleHelp() {
//     const helpBox = document.getElementById("helpBox");
//     helpBox.style.display = helpBox.style.display === "none" ? "block" : "none";
// }

// document.addEventListener("DOMContentLoaded", () => {
//     document.getElementById("helpBox").style.display = "none";
// });


const binaryMap = {
    'A': "1101", 'B': "10110", 'C': "0001", 'D': "0110", 'E': "111",
    'F': "00101", 'G': "01001", 'H': "00001", 'I': "1010", 'J': "010000",
    'K': "10001", 'L': "0111", 'M': "11000", 'N': "1001", 'O': "0011",
    'P': "11101", 'Q': "11001", 'R': "10000", 'S': "01101", 'T': "0101",
    'U': "10111", 'V': "000001", 'W': "10101", 'X': "001001", 'Y': "0100001",
    'Z': "11100", ' ': "00000"
};

const reverseBinaryMap = Object.fromEntries(Object.entries(binaryMap).map(([letter, code]) => [code, letter]));

//binery to text 
function binaryToText(binary) {
    return binary.split(' ').map(bin => reverseBinaryMap[bin] || '?').join('');
}

//text to binery
function textToBinary(text) {
    return text.toUpperCase().split('').map(char => binaryMap[char] || '?').join(' ');
}

function convertBinary() {
    const input = document.getElementById("input").value.trim();
    const output = document.getElementById("output");
    
    if (/^[01 ]+$/.test(input)) {
        // If the input contains only 0, 1, and spaces, convert it to text.
        output.value = binaryToText(input);
    } else {
        // else convert the input to **binary**.
        output.value = textToBinary(input);
    }
}

function toggleHelp() {
    const helpBox = document.getElementById("helpBox");
    helpBox.style.display = helpBox.style.display === "none" ? "block" : "none";
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("helpBox").style.display = "none";
});
