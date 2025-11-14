import { LightningElement, track } from 'lwc';
import getClaudeResponse from '@salesforce/apex/ClaudeController.getClaudeResponse';

export default class EmployeeSignupForm extends LightningElement {
    @track name = '';
    @track email = '';
    @track skills = '';
    @track interests = '';
    @track preferredCause = '';
    @track causeOptions = [
        { label: 'Environment', value: 'Environment' },
        { label: 'Education', value: 'Education' },
        { label: 'Healthcare', value: 'Healthcare' },
        { label: 'Animal Welfare', value: 'Animal Welfare' },
    ];

    // Chatbot-related variables
    @track showChat = false;
    @track messages = [];
    userInput = '';

    // Form handlers
    handleChange(event) {
        const field = event.target.dataset.field;
        this[field] = event.target.value;
    }

    handleSubmit() {
        alert(`Thank you, ${this.name}! Your signup was submitted successfully.`);
    }

    // Chatbot logic
    toggleChat() {
        this.showChat = !this.showChat;
    }

    handleInputChange(event) {
        this.userInput = event.target.value;
    }

    async handleSend() {
        if (!this.userInput) return;

        const userMsg = {
            id: this.messages.length + 1,
            text: this.userInput,
            className: 'user-msg'
        };
        this.messages = [...this.messages, userMsg];

        const input = this.userInput;
        this.userInput = '';

        try {
            const response = await getClaudeResponse({ prompt: input });
            const botMsg = {
                id: this.messages.length + 1,
                text: response,
                className: 'bot-msg'
            };
            this.messages = [...this.messages, botMsg];
        } catch (error) {
            console.error(error);
            const errorMsg = {
                id: this.messages.length + 1,
                text: 'Oops! Something went wrong connecting to Claude.',
                className: 'bot-msg'
            };
            this.messages = [...this.messages, errorMsg];
        }
    }
}
