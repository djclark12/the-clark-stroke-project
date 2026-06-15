export interface ContactNotification {
  name: string;
  email: string;
  topic: string;
}

export interface SubscriberVerification {
  email: string;
  verificationUrl: string;
}

export interface VolunteerNotification {
  name: string;
  email: string;
  interestAreas: string[];
}

export interface EmailProvider {
  sendContactNotification(input: ContactNotification): Promise<void>;
  sendSubscriberVerification(input: SubscriberVerification): Promise<void>;
  sendVolunteerNotification(input: VolunteerNotification): Promise<void>;
}

class ConsoleEmailProvider implements EmailProvider {
  async sendContactNotification(input: ContactNotification) {
    console.warn(
      `Email provider not configured; stored contact submission for topic "${input.topic}".`,
    );
  }

  async sendSubscriberVerification(input: SubscriberVerification) {
    console.warn(
      "Email provider not configured; newsletter verification email not sent.",
    );
    if (import.meta.env.DEV) {
      console.info(
        `Local newsletter verification preview: ${input.verificationUrl}`,
      );
    }
  }

  async sendVolunteerNotification(input: VolunteerNotification) {
    console.warn(
      `Email provider not configured; stored volunteer interest with ${input.interestAreas.length} interest areas.`,
    );
  }
}

class ResendEmailProvider implements EmailProvider {
  constructor(
    private apiKey: string,
    private toEmail: string,
  ) {}

  private async send(subject: string, text: string, to = this.toEmail) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${this.apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: "Project Notifications <notifications@example.com>",
        to,
        subject,
        text,
      }),
    });
    if (!response.ok) throw new Error("Email provider request failed.");
  }

  async sendContactNotification(input: ContactNotification) {
    await this.send(
      `Contact form: ${input.topic}`,
      `A contact submission was stored from ${input.name} <${input.email}>.`,
    );
  }

  async sendSubscriberVerification(input: SubscriberVerification) {
    await this.send(
      "Confirm your subscription",
      `Confirm your subscription: ${input.verificationUrl}`,
      input.email,
    );
  }

  async sendVolunteerNotification(input: VolunteerNotification) {
    await this.send(
      "Volunteer interest submitted",
      `A volunteer interest submission was stored from ${input.name} <${input.email}>.`,
    );
  }
}

export function createEmailProvider(env?: {
  EMAIL_PROVIDER_API_KEY?: string;
  CONTACT_NOTIFICATION_EMAIL?: string;
}) {
  if (env?.EMAIL_PROVIDER_API_KEY && env.CONTACT_NOTIFICATION_EMAIL) {
    return new ResendEmailProvider(
      env.EMAIL_PROVIDER_API_KEY,
      env.CONTACT_NOTIFICATION_EMAIL,
    );
  }
  return new ConsoleEmailProvider();
}
