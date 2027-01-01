// Contact form: turns the answers into a WhatsApp message to the side they chose.
// No data leaves the browser until the visitor presses send in WhatsApp.
import { landscapingWhatsappLink, whatsappLink } from '../config/site';

export type Service = 'landscaping' | 'gifts' | 'other';

const TOPIC: Record<Service, string> = {
  landscaping: "I'd like to ask about landscaping.",
  gifts: "I'd like to ask about return gifts.",
  other: 'I have a question.',
};

export function contactLink(service: Service, name: string, message: string): string {
  const text = `Hi Laughing Earth! This is ${name}. ${TOPIC[service]}\n\n${message}`;
  return service === 'landscaping' ? landscapingWhatsappLink(text) : whatsappLink(text);
}

export function init() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  const status = document.querySelector<HTMLElement>('[data-contact-status]');
  if (!form || !status) return;

  // Spaces alone would pass "required" and open WhatsApp with a blank message.
  const required = Array.from(form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea'));
  const checkBlank = (field: HTMLInputElement | HTMLTextAreaElement) =>
    field.setCustomValidity(field.value && !field.value.trim() ? 'Please fill in this field.' : '');
  required.forEach((field) => field.addEventListener('input', () => checkBlank(field)));

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const text = (key: string) => String(data.get(key) ?? '').trim();
    const href = contactLink(text('service') as Service, text('name'), text('text'));

    window.open(href, '_blank', 'noopener');

    // The browser doesn't say whether a pop-up blocker stepped in, so offer the link too.
    const link = Object.assign(document.createElement('a'), {
      href,
      target: '_blank',
      rel: 'noopener noreferrer',
      textContent: 'Open WhatsApp',
    });
    status.replaceChildren("Your message is ready in WhatsApp. Tap send there to reach us. Didn't open? ", link);
  });
}
