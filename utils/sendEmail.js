const nodemailer = require('nodemailer');

const sendEmail = async (option) => {
// Looking to send emails in production? Check out our Email API/SMTP product!
    const transport = nodemailer.createTransport({
        host: "sandbox.smtp.mailtrap.io",
        port: 2525,
        auth: {
            user: "9f50b08e3eec36",
            pass: "a76cbf93924d1b"
        }
    });

    const message ={
        from: 'VLSC Shop <khungboias@gmail.com>',
        to: option.email,
        subject: option.subject,
        text: option.message,
    };

    await transport.sendMail(message);
};

module.exports = sendEmail;
