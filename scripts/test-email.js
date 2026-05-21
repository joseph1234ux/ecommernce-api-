require('dotenv').config();
const { sendEmail } = require('../src/utils/email.js');

async function testEmail() {
    try {
        await sendEmail({
            to: 'tp.143@yahoo.com',
            subject: 'Testing - Secure Email Setup',
            text: 'Hello! Email sending works with environment variables. No more hardcoded credentials.'
        });
        console.log('✅ Test email sent successfully!');
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        process.exit(1);
    }
}

testEmail();

