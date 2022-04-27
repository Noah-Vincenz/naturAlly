const express = require("express");
const bodyParser = require("body-parser");
const nodemailer = require("nodemailer");
const accountSid = "ACc376ef236d3f499bdfc21710ff56dab9";
const authToken = "ff10db2a0a2ca39d6d4f1cb1b9bd77e0";
const client = require("twilio")(accountSid, authToken);

const app = express();
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

var transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "developertest71296@gmail.com",
    pass: "bhagyashree@71296",
  },
});

app.post("/api/sendmessages", (req, res) => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const { fromMessage, toMessage } = req.body;
  client.messages
    .create({
      from: fromMessage,
      to: toMessage,
      body: `Hello your OTP is ${randomNum}`,
    })
    .then((message) => {
      res.json({
        msg: "message send succesfully",
        data: message,
      });
    })
    .catch((err) => {
      console.log("error", err);
    });
});

app.post("/api/sendemail", (req, res) => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  var mailOptions = {
    from: "developertest71296@gmail.com",
    to: "patidarshubham556@gmail.com",
    subject: "Naturally OTP sent",
    text: `Hello your OTP is ${randomNum}`,
  };
  transporter.sendMail(mailOptions, (err, result) => {
    if (err) {
      return res.json({
        msg: "error==",
        error: err,
      });
    } else {
      res.json({
        msg: "email sent successfully",
        data: result,
      });
    }
  });
});

app.listen(3001, () =>
  console.log("Express server is running on localhost:3001")
);
