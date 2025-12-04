// Getting the display box where numbers will appear
let input = document.getElementById('inputBox');

// Selecting all button elements on the page
let buttons = document.querySelectorAll('button');

let string = ""; // This will store the entire input (like "7+8-2")
let arr = Array.from(buttons); // Converting buttons into an array to loop over them

arr.forEach(button => {
    // Adding click event to every button
    button.addEventListener('click', (e) =>{

        // If '=' button is clicked → calculate the final result
        if(e.target.innerHTML == '='){
            string = eval(string);     // eval() evaluates the math expression written as text
            input.value = string;      // Display result
        }

        // If 'AC' button is clicked → clear everything
        else if(e.target.innerHTML == 'AC'){
            string = "";               // Reset stored string
            input.value = string;      // Clear display
        }

        // If 'DEL' button is clicked → remove last character
        else if(e.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length - 1); // Deletes last character
            input.value = string;      // Update display
        }

        // If any number/operator button is clicked → add it to the input
        else{
            string += e.target.innerHTML; // Add clicked button text to string
            input.value = string;         // Show updated expression
        }
    })
})


// getElementById() → Finds an element using its id from the HTML page
// querySelectorAll() → Selects all elements that match a CSS selector (here it selects all buttons)
// Array.from() → Converts something (like NodeList) into an array so we can use array methods
// addEventListener() → Allows us to run some code when an event happens (like a click)
// substring() → Returns a part of a string (used to remove the last character)
// eval() → Calculates/executes a string as a mathematical expression (example: "7+3" becomes 10)

// 🎯 Summary of predefined functions in your calculator
// | Function             | Purpose                          |
// | -------------------- | -------------------------------- |
// | `getElementById()`   | Find element by id               |
// | `querySelectorAll()` | Select multiple elements         |
// | `Array.from()`       | Convert list to array            |
// | `addEventListener()` | Run code on events (like clicks) |
// | `substring()`        | Remove part of a string          |
// | `eval()`             | Calculate math expression        |
