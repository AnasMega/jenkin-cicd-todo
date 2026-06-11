const express = require('express')
const app = express()
const port = 3000
const nodemailer = require("nodemailer");


// Create a transporter object using Hostinger's SMTP settings
//  const transporter = nodemailer.createTransport({
//   host: "smtp.gmail.com",
//   port: 465,
//   secure: true,
//   auth: {
//     user: "anas.megatech@gmail.com",
//     pass: "ebbt bors zgdh crxh" // Use app password if 2FA is enabled
//   },
//   tls: {
//     rejectUnauthorized: false // Only for testing
//   }
// });

// Verify the configuration (good practice)
// transporter.verify(function (error, success) {
//   if (error) {
//     console.log("SMTP configuration error:", error);
//   } else {
//     console.log("Server is ready to take our messages");
//   }
// });
app.get('/', (req, res) => {
  
  res.status(200).json({ message: "success", data: "this is working Alhamduliaah prod1!!" })
})
app.get('/test', (req, res) => {
  
  res.status(200).json({ message: "success", data: "this is working Alhamduliaah !!" })
})
app.get('/test-app', (req, res) => {
  
  res.status(200).json({ message: "success", data: "this is working Alhamduliaah !!" })
})

app.get('/anas', (req, res) => {
  
  res.status(200).json({ message: "success", data: "this is anas working Alhamduliaah prod1!!" })
})


// app.get('/test-email', async (req, res) => {
//   try {
//     // Create a transporter using Gmail SMTP
//     const transporter = nodemailer.createTransport({
//       host: "smtp.titan.email",
//       port: 587,
//       secure: false, // MUST be false for STARTTLS
//       auth: {
//         user: "noreply@youngsbazar.com",
//         pass: "YB@noreply786"
//       },
//       tls: {
//         minVersion: "TLSv1.2"
//       }
//     });

//     // Compose the email
//     const mailOptions = {
//       from: `"YoungBazar" <noreply@youngsbazar.com>`,
//       to: 'anas.megatech@gmail.com',
//       subject: `Order Confirmation -`,
//       html: `
//         <h2>Thank you for your order,!</h2>
//         <hr/>
//         <h3>Order Details:</h3>
//         <div>77777</div>
//         <p>We’ll notify you when your items have shipped.</p>
//         <br/>
//         <p>Best Regards,<br/>Youngbazar Team</p>
//       `,
//     };

//     // Send the email
//     const info = await transporter.sendMail(mailOptions);
//     console.log('Email sent: %s', info.messageId);
//   } catch (error) {
//     console.error('Failed to send confirmation email:', error);
//   }
// });
// app.get('/chat/me', (req, res) => {
//   const { chat } = req.body;
//   const response = await ollama.chat({
//     model: 'llama3.1',
//     messages: [{ role: 'user', content: chat }],
//   })
//   res.status(200).json({ message: "success", data: response })
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})