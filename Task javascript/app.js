
function startGenerator() {

    let length = parseInt(prompt("Enter password length:"));

    if (isNaN(length)) {
        alert("Please enter a valid number.");
    }
    else if (length < 8) {
        alert("Password must be at least 8 characters.");
    }
    else if (length > 20) {
        alert("Maximum 20 characters allowed.");
    }
    else {

        let lowercase = ["a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];

        let uppercase = ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

        let numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];

        let symbols = ["!", "@", "#", "$", "%", "&", "*"];

        let allArrays = [lowercase, uppercase, numbers, symbols];

        let password = "";

        for (let i = 0; i < length; i++) {

            let randomArray = Math.floor(Math.random() * allArrays.length);

            let selectedArray = allArrays[randomArray];

            let randomCharacter = Math.floor(Math.random() * selectedArray.length);

            password = password + selectedArray[randomCharacter];
        }

        alert("Your password is: " + password + " (Length: " + password.length + ")");
    }
}