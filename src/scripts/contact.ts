/* Pre-selects the enquiry type when a service page links here. The form works
   without it. */
import { NEEDS, pickNeed } from '../lib/contact';

const select = document.querySelector<HTMLSelectElement>('#contact-need');
const need = pickNeed(
  new URLSearchParams(window.location.search).get('need'),
  NEEDS.map(({ value }) => value)
);

if (select && need) select.value = need;
