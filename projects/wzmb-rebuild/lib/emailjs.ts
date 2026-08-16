import emailjs from "@emailjs/browser";

const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const isPlaceholder = (v?: string) => !v || v.startsWith("REPLACE_ME");

export const emailjsConfigured =
  !isPlaceholder(SERVICE_ID) && !isPlaceholder(TEMPLATE_ID) && !isPlaceholder(PUBLIC_KEY);

export type AuditRequest = {
  name: string;
  phone: string;
  email: string;
  message: string;
  packageInterest: string;
};

export async function sendAuditRequest(data: AuditRequest): Promise<void> {
  if (!emailjsConfigured) {
    throw new Error("EmailJS is not configured yet");
  }
  await emailjs.send(
    SERVICE_ID as string,
    TEMPLATE_ID as string,
    {
      from_name: data.name,
      phone: data.phone,
      reply_to: data.email,
      message: data.message,
      package_interest: data.packageInterest,
    },
    { publicKey: PUBLIC_KEY as string },
  );
}
