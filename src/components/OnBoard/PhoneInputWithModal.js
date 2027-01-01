import React from 'react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import './PhoneInputWithModal.css';

// Initial dialing code of the phone fields. Hebrew sign-up: Israel (as before). Other languages: the region of the browser locale
// ("en-GB" -> gb, "pt-BR" -> br), else the US - the visitor can always pick another country from the list.
export function defaultPhoneCountry(language) {
  if (language === 'he') return 'il';
  const region = typeof navigator !== 'undefined' ? /^[a-z]{2,3}(?:-[A-Za-z]{4})?-([A-Za-z]{2})\b/.exec(navigator.language || '')?.[1] : '';
  return region ? region.toLowerCase() : 'us';
}

const PhoneInputWithModal = ({ value, onChange, country = 'il', ...props }) => {
  // react-phone-input-2 expects values WITHOUT the + prefix (e.g., "972505278310")
  // The library handles the display format internally
  let formattedValue = value || '';
  
  // Remove + if it exists (for consistency)
  if (formattedValue && typeof formattedValue === 'string' && formattedValue.startsWith('+')) {
    formattedValue = formattedValue.substring(1);
  }

  return (
    <div className="simple-phone-input">
      <PhoneInput
        country={country}
        value={formattedValue}
        onChange={onChange}
        enableSearch={true}
        searchPlaceholder="Search..."
        {...props}
      />
    </div>
  );
};

export default PhoneInputWithModal;
