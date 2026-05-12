import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const sendOtpForupdate = async (email,otp) => {
    const res = await resend.emails.send({
        from: "vortex@bhavya.alactichost.net",
        to: email,
        subject: "Your OTP for updating Password",
        html: `
            <h1> Your OTP for updating the password is <br>${otp}</br></h1>
        `
    })
}

export default sendOtpForupdate