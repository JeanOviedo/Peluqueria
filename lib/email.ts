import nodemailer from 'nodemailer';

export async function sendGmailNotification(to: string, subject: string, html: string) {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });

        if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD) {
            console.log('[Email Mock] Would send email to:', to);
            console.log('[Email Mock] Subject:', subject);
            return true;
        }

        const info = await transporter.sendMail({
            from: `"PeluquerIA Spa" <${process.env.GMAIL_USER}>`,
            to,
            subject,
            html,
        });

        console.log('Message sent: %s', info.messageId);
        return true;
    } catch (error) {
        console.error('Error sending email', error);
        return false;
    }
}
