import { useEffect, useRef } from 'react';

// The static <title> of the service pages (add a card, payment result, connect WhatsApp ...) is Hebrew - a route's metadata cannot depend on who is looking.
// While such a page is shown in English the browser tab says so too. Hebrew is left exactly as it is.
// Nothing is restored when the page unmounts on purpose: a client-side navigation sets the next page's own title, and a late "restore" from here would overwrite it.
export default function useEnglishTitle(isEnglish, englishTitle) {
  const hebrewTitle = useRef(null);
  useEffect(() => {
    if (isEnglish) {
      if (hebrewTitle.current === null) hebrewTitle.current = document.title;
      document.title = englishTitle;
    } else if (hebrewTitle.current !== null) {
      document.title = hebrewTitle.current; // the page went back to Hebrew (the visitor switched the language)
      hebrewTitle.current = null;
    }
  }, [isEnglish, englishTitle]);
}
