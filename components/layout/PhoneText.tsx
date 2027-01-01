// Turns every phone number inside a sentence into a tap-to-call link that never breaks across two lines.
const PHONE = /(\(\d{3}\)\s\d{3}-\d{4})/;

interface PhoneTextProps {
  text: string;
}

export function PhoneText({ text }: PhoneTextProps) {
  return (
    <>
      {text.split(PHONE).map((part, index) =>
        PHONE.test(part) ? (
          <a
            key={index}
            href={`tel:+1${part.replace(/\D/g, "")}`}
            className="inline-block whitespace-nowrap py-0.5 underline underline-offset-2 hover:no-underline"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}
