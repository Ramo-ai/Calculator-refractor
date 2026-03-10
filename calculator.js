// Import utility functions
import{calculate, formatNumber} from './utilities.js';

// Calculator Main Logic
class Calculator {
    constructor() {
        // DOM-Document Object Model selection: HTML elements connected to JavaScript
        this.display = document.getElementById('display');
        this.clearBtn = document.getElementById('clear');
        // spread operator converts NodeList to Array
        this.buttons = [...document.querySelectorAll('.btn')];
        
        // Storing memory of calculator when user is calculating 
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.shouldResetDisplay = false;
        
        // Initialize event listeners
        this.init();
    }
    
    // Initialize method
    // Arrow function keeps correct "this" context
    init() {
        this.buttons.forEach(btn => {
            btn.addEventListener('click', (e) => this.handleButtonClick(e));
        });
        
        this.clearBtn.addEventListener('click', () => this.clear());
    };
    
        // Destructuring used to extract event target
        // Handle Button clicks
    handleButtonClick = (e) => {
        const btn = e.target; 
        const value = btn.getAttribute('data-value');
        
        if (btn.classList.contains('clear')) {
            this.clear();
        }
        else if (btn.classList.contains('operator')) {
            this.handleOperator(value);
        } 
        else if (btn.classList.contains('equals')) {
            this.handleEquals();
        } 
        else {
            this.handleNumber(value);
        }
    };
    
        // Template Literals used for string concatenation
        // default parameters used
        // Number input handling
    handleNumber= (num = '0') => {
        if (this.shouldResetDisplay) {
            this.currentValue = num;
            this.shouldResetDisplay = false;
        } else {
            this.currentValue = this.currentValue === '0' 
            ? num :  `${this.currentValue}${num}`;
        }
        this.updateDisplay();
    };

    // Operator handling
    // Stores first number and operator
    handleOperator = (op = '+') => {
        if (this.operation !== null && !this.shouldResetDisplay) {
            this.handleEquals();
        }
        
        this.previousValue = this.currentValue;
        this.operation = op;
        this.shouldResetDisplay = true;
    };
    
    // Calculate result
    // uses try-catch for error handling
    // Call utility functions (ES6 modular programming)
    handleEquals = () => {
        if (this.operation === null || this.shouldResetDisplay) {
            return;
        }
        
        try {
            const result = calculate(
                parseFloat(this.previousValue),
                this.operation,
                parseFloat(this.currentValue)
            );
            
            this.currentValue = formatNumber(result);
            this.operation = null;
            this.shouldResetDisplay = true;
            this.updateDisplay();
        } 
        
        catch (error) {
            this.display.value = 'Error';
            this.currentValue = '0';
        }
    };
    
    clear = () => {
        this.currentValue = '0';
        this.previousValue = '';
        this.operation = null;
        this.shouldResetDisplay = false;
        this.updateDisplay();
    };

    // Update display screen
    // DOM manipulation
    updateDisplay = () => {
        this.display.value = this.currentValue;
    };
}

// Initialize calculator when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new Calculator();
});
