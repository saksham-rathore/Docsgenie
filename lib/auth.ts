import { betterAuth } from "better-auth";
import { APIError } from "better-auth/api";
import { organization } from "better-auth/plugins";
import { Resend } from "resend";
import { z } from "zod";
import { pool } from "./db";
import { workspaceName } from "./validation";

const env = z
  .object({
    APP_NAME: z.string().trim().min(1).default("docsgenei"),
    BETTER_AUTH_URL: z.url(),
    BETTER_AUTH_SECRET: z.string().min(32),
    DATABASE_URL: z.url(),
  })
  .parse(process.env);
export const appName = env.APP_NAME;
const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, RESEND_API_KEY, EMAIL_FROM } = process.env;
export const googleEnabled = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);
export const mailEnabled = Boolean(RESEND_API_KEY && EMAIL_FROM);
if (
  Boolean(GOOGLE_CLIENT_ID) !== Boolean(GOOGLE_CLIENT_SECRET) ||
  Boolean(EMAIL_FROM) !== Boolean(RESEND_API_KEY)
)
  throw Error("Incomplete OAuth or email configuration");
if (!mailEnabled && !["localhost", "127.0.0.1"].includes(new URL(env.BETTER_AUTH_URL).hostname))
  throw Error("Configure Resend before deploying");
async function send(to: string, subject: string, text: string) {
  if (!EMAIL_FROM || !RESEND_API_KEY) throw Error("Mail unavailable");
  const result = await new Resend(RESEND_API_KEY).emails.send({
    from: EMAIL_FROM,
    to,
    subject,
    text,
  });
  if (result.error) throw Error("Delivery failed");
}
function checkedName(value: unknown) {
  const result = workspaceName.safeParse(value);
  if (!result.success)
    throw new APIError("BAD_REQUEST", {
      message: "Please enter a workspace name of 1 to 60 characters.",
    });
  return result.data;
}
export const auth = betterAuth({
  appName,
  baseURL: env.BETTER_AUTH_URL,
  secret: env.BETTER_AUTH_SECRET,
  database: pool,
  rateLimit: { enabled: true, storage: "database" },
  emailAndPassword: { enabled: true, minPasswordLength: 12, requireEmailVerification: mailEnabled },
  emailVerification: mailEnabled
    ? {
        sendOnSignUp: true,
        sendVerificationEmail: async ({ user, url }) =>
          send(
            user.email,
            `Verify your ${appName} account`,
            `Confirm your email by opening ${url}`,
          ),
      }
    : undefined,
  socialProviders:
    GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET
      ? { google: { clientId: GOOGLE_CLIENT_ID, clientSecret: GOOGLE_CLIENT_SECRET } }
      : {},
  plugins: [
    organization({
      requireEmailVerificationOnInvitation: true,
      organizationHooks: {
        beforeCreateOrganization: async ({ organization }) => ({
          data: { ...organization, name: checkedName(organization.name) },
        }),
        beforeUpdateOrganization: async ({ organization }) => {
          if (organization.name !== undefined)
            return { data: { ...organization, name: checkedName(organization.name) } };
        },
      },
      sendInvitationEmail: async ({ email, id, organization }) =>
        send(
          email,
          `Join ${appName}`,
          `To join ${organization.name}, sign in with this email and open ${env.BETTER_AUTH_URL}/workspaces?invite=${encodeURIComponent(id)}`,
        ),
    }),
  ],
});
