import { ActionForm, SubmitButton } from "@/components/forms";
import { Card, ConsoleHeader } from "@/components/ui";
import { deleteContactMessageAction } from "@/lib/actions/contact";
import { formatStamp } from "@/lib/dates";
import { listContactMessages } from "@/lib/db/repo";

export const metadata = { title: "Messages" };

export default async function MessagesPage() {
  let messages: Awaited<ReturnType<typeof listContactMessages>> = [];
  let unavailable = false;
  try {
    messages = await listContactMessages();
  } catch {
    unavailable = true;
  }

  return (
    <div className="grid gap-4">
      <ConsoleHeader title="Messages" text="Messages sent from the Scanora contact form. Delete a message after you have read it." />
      {unavailable ? <p className="text-sm text-muted">Messages could not be loaded.</p> : null}
      {!unavailable && messages.length === 0 ? <p className="text-sm text-muted">No messages yet.</p> : null}
      {messages.map((message) => (
        <Card key={message.id}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-sans text-sm font-semibold text-[#0b1f44]">{message.name}</h2>
            <p className="text-xs text-[#5b6b80]">{formatStamp(message.createdAt)}</p>
          </div>
          <a href={`tel:${message.phone.replace(/\s/g, "")}`} className="mt-1 inline-block text-sm font-semibold text-[#2f6bff]">
            {message.phone}
          </a>
          <p className="mt-3 text-sm leading-6 whitespace-pre-wrap text-[#3d4d66]">{message.message}</p>
          <ActionForm action={deleteContactMessageAction} className="mt-4 flex flex-wrap items-center justify-end gap-3">
            <input type="hidden" name="id" value={message.id} />
            <SubmitButton variant="danger" confirmText="Delete this message from the database?">
              Delete
            </SubmitButton>
          </ActionForm>
        </Card>
      ))}
    </div>
  );
}
