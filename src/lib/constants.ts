export const WHATSAPP_NUMBER = "919953175709";
export const PHONE_URL = `tel:+${WHATSAPP_NUMBER}`;

export const waLink = (message: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const BOOK_LINK = waLink("Hi Mansi, I'd like to book a free consultation.");

export const INSTAGRAM_URL = "https://www.instagram.com/nutrialiment.mansi";
export const EMAIL_ADDRESS = "nutrialimentbymansi@gmail.com";
export const EMAIL_URL = `mailto:${EMAIL_ADDRESS}`;

export const ADDRESS_LINE_1 = "A-346, FF";
export const ADDRESS_LINE_2 = "Vikas Puri, New Delhi 110018";
export const ADDRESS = `${ADDRESS_LINE_1}, ${ADDRESS_LINE_2}`;
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  ADDRESS,
)}`;
