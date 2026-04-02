import { useState } from 'react';
import { FiTag } from 'react-icons/fi';
import { IoClose } from 'react-icons/io5';
import './PromoBanner.css';

export default function PromoBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="promo-banner" id="promo-banner">
      <div className="promo-banner__content">
        <FiTag className="promo-banner__icon" />
        <span>On your first order</span>
        <span className="promo-banner__highlight">50% OFF</span>
        <span className="promo-banner__divider">•</span>
        <span>For all products buy now get the offer</span>
      </div>
      <button className="promo-banner__close" onClick={() => setVisible(false)} aria-label="Close promotion">
        <IoClose />
      </button>
    </div>
  );
}
