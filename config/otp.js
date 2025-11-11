require('dotenv').config();
const sgMail = require('@sendgrid/mail');

sgMail.setApiKey(process.env.mail);

async function sendMail(to, subject, text) {
  try {
    // Ensure text is a string
    const textContent = String(text);

    const msg = {
      to,
      from: 'scartradin@gmail.com', // must be a verified sender in SendGrid
      subject,
      text: textContent,
      html: `<p>${textContent}</p>` // optional HTML version
    };

    const response = await sgMail.send(msg);
    console.log('Email sent successfully:', response[0].statusCode);
  } catch (err) {
    console.error('Error sending email:', err);
  }
}

module.exports = { sendMail };