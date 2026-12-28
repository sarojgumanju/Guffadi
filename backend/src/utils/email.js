import { Resend } from "resend";
import { createWelcomeEmailTemplate } from "../../emails/emailTemplates.js";
import config from "../config/config.js";

const resend = new Resend(config.resendApiKey);

const sendEmail = async (recipient, recipientName, clientUrl) => {

    if(!config.senderName || !config.emailFrom){
        throw new Error("Email sender configuration missing (EMAIL_FROM / EMAIL_FROM_NAME)")
    }

    if(!recipient){
        throw new Error("Recipient email is required!");
    }

    if(!clientUrl){
        throw new Error("clientUrl is required!");
    }
    
  const { data, error } = await resend.emails.send({
    from: `${config.senderName} <${config.emailFrom}>`,
    to: recipient,
    subject: "Welcome to Guffadi Chat Application",
    html: createWelcomeEmailTemplate(recipientName, clientUrl),
  });

  if (error) {
    return console.error({ error });
  }

  // console.log({ data });
};

export default sendEmail;
