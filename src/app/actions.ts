"use server";

import { generateEmailTemplate } from "@/lib/emailTemplate";
import { State } from "./_components/SendMail";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendMail(prevState: State, formData: FormData): Promise<State> {
    try {
        const gmailRegex = /^[a-zA-Z0-9._%+-]/;
        const name = formData.get("name") as string;
        const message = formData.get("message") as string;
        if (!name || !message) {
            return { success: false, isSent: true, message: "Please provide all the required fields." };
        }
        if (!gmailRegex.test(name)) {
            return { success: false, isSent: true, message: "Please provide a valid Gmail address." };
        }
        const { data, error } = await resend.emails.send({
            from: "From <onboarding@resend.dev>",
            to: "satnam.meena2004@gmail.com",
            subject: "New Message from Portfolio Contact",
            html: `<p>New message from ${name}:</p><p>${message}</p>`,
        });

        if (error) {
            console.error("Resend error:", error);
            return { success: false, isSent: true, message: error.message || "Failed to send message." };
        }
        console.log("message sent successfully:", data);
        return { success: true, isSent: true, message: "message sent!" };
    } catch (err) {
        console.error("Error sending message:", err);
        return { success: false, isSent: true, message: "Failed to send message." };
    }
}
