const { consumeFromQueue } = require('./broker');
const { sendEmail } = require('../service/mail.service');

async function handleMessage(queueName, parsedData) {
    if (queueName === 'LOGIN_USER') {
        const subject = '🔒 Security Alert: Successful Sign In to Apex CRM';
        const textContent = `Hello ${parsedData.fullName || 'User'}, your Apex CRM account was logged into on ${new Date().toLocaleString()}.`;
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; background-color: #0c0c0c; color: #ffffff; padding: 30px; border-radius: 16px;">
                <h2 style="color: #4A7BFF; margin-bottom: 10px;">Apex CRM Security Alert</h2>
                <p style="color: #e4e4e7; font-size: 14px;">Hello <strong>${parsedData.fullName || 'User'}</strong>,</p>
                <p style="color: #a1a1aa; font-size: 14px;">Your account (<strong>${parsedData.email}</strong>) was successfully logged into.</p>
                <div style="background-color: #18181b; padding: 15px; border-radius: 10px; margin: 20px 0; border: 1px solid #27272a;">
                    <p style="margin: 0; color: #34d399; font-size: 13px;">✔ Status: Successful Authentication</p>
                    <p style="margin: 5px 0 0 0; color: #a1a1aa; font-size: 12px;">Timestamp: ${new Date().toLocaleString()}</p>
                </div>
                <p style="color: #71717a; font-size: 12px;">If you did not perform this login, please change your password immediately in System Settings.</p>
            </div>
        `;
        await sendEmail(parsedData.email, subject, textContent, htmlContent);
    } else if (queueName === 'FORGOT_PASSWORD') {
        const subject = '🔑 Your 6-Digit Password Reset OTP - Apex CRM';
        const textContent = `Hello ${parsedData.fullName || 'User'}, your 6-digit OTP code to reset your Apex CRM password is: ${parsedData.otp}. This code expires in 10 minutes.`;
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; background-color: #0c0c0c; color: #ffffff; padding: 30px; border-radius: 16px;">
                <h2 style="color: #60a5fa; margin-bottom: 10px;">Apex CRM Password Reset Request</h2>
                <p style="color: #e4e4e7; font-size: 14px;">Hello <strong>${parsedData.fullName || 'User'}</strong>,</p>
                <p style="color: #a1a1aa; font-size: 14px;">We received a request to reset your password. Use the authorization OTP code below to proceed:</p>
                <div style="background-color: #1e1b4b; text-align: center; padding: 20px; border-radius: 12px; margin: 25px 0; border: 1px solid #4338ca;">
                    <span style="font-size: 36px; font-weight: bold; letter-spacing: 8px; color: #818cf8;">${parsedData.otp}</span>
                </div>
                <p style="color: #fbbf24; font-size: 13px;">⏱️ This verification code will expire in <strong>10 minutes</strong>.</p>
                <p style="color: #71717a; font-size: 12px; margin-top: 20px;">If you did not request a password reset, please ignore this email.</p>
            </div>
        `;
        await sendEmail(parsedData.email, subject, textContent, htmlContent);
    } else if (queueName === 'RESET_PASSWORD') {
        const subject = '✅ Password Reset Confirmation - Apex CRM';
        const textContent = `Hello ${parsedData.fullName || 'User'}, your Apex CRM password has been updated successfully.`;
        const htmlContent = `
            <div style="font-family: Arial, sans-serif; background-color: #0c0c0c; color: #ffffff; padding: 30px; border-radius: 16px;">
                <h2 style="color: #34d399; margin-bottom: 10px;">Password Reset Successful</h2>
                <p style="color: #e4e4e7; font-size: 14px;">Hello <strong>${parsedData.fullName || 'User'}</strong>,</p>
                <p style="color: #a1a1aa; font-size: 14px;">Your password for <strong>${parsedData.email}</strong> was updated successfully.</p>
                <p style="color: #71717a; font-size: 12px; margin-top: 20px;">You can now log in to Apex CRM using your new credentials.</p>
            </div>
        `;
        await sendEmail(parsedData.email, subject, textContent, htmlContent);
    }
}

function initListeners() {
    consumeFromQueue('LOGIN_USER', (data) => {
        try {
            const parsed = typeof data === 'string' ? JSON.parse(data) : data;
            handleMessage('LOGIN_USER', parsed);
        } catch (e) { console.error('Error handling LOGIN_USER message:', e); }
    });

    consumeFromQueue('FORGOT_PASSWORD', (data) => {
        try {
            const parsed = typeof data === 'string' ? JSON.parse(data) : data;
            handleMessage('FORGOT_PASSWORD', parsed);
        } catch (e) { console.error('Error handling FORGOT_PASSWORD message:', e); }
    });

    consumeFromQueue('RESET_PASSWORD', (data) => {
        try {
            const parsed = typeof data === 'string' ? JSON.parse(data) : data;
            handleMessage('RESET_PASSWORD', parsed);
        } catch (e) { console.error('Error handling RESET_PASSWORD message:', e); }
    });
}

initListeners.processDirectly = (queueName, data) => {
    handleMessage(queueName, data);
};

module.exports = initListeners;