import React from 'react';
import { Text } from 'react-native';

// Plain-text icons rendered with the default system font (no icon font library).
const GLYPHS = {
  // navigation / actions
  'chevron-forward': '›',
  'chevron-up': '˄',
  'chevron-down': '˅',
  'arrow-back': '←',
  'arrow-forward': '→',
  add: '+',
  remove: '−',
  close: '✕',
  'close-circle': '✕',
  checkmark: '✓',
  'checkmark-circle': '✓',
  // ratings / favorites
  star: '★',
  'star-half': '★',
  'star-outline': '☆',
  heart: '♥',
  'heart-outline': '♡',
  // emoji-based
  search: '🔍',
  'search-outline': '🔍',
  'cart-outline': '🛒',
  'basket-outline': '🧺',
  'trash-outline': '🗑',
  pricetag: '🏷',
  'cube-outline': '📦',
  'lock-closed-outline': '🔒',
  'share-outline': '↗',
  'receipt-outline': '🧾',
  receipt: '🧾',
  home: '🏠',
  'home-outline': '🏠',
  compass: '🧭',
  'compass-outline': '🧭',
  person: '👤',
  'person-outline': '👤',
  'swap-vertical': '⇅',
  grid: '▦',
  list: '☰',
  'location-outline': '📍',
  'flash-outline': '⚡',
  'card-outline': '💳',
  'logo-apple': 'Pay',
  'cash-outline': '💵',
  'airplane-outline': '✈',
  'shield-checkmark-outline': '🛡',
  'notifications-outline': '🔔',
  'help-circle-outline': '?',
  'information-circle-outline': 'i',
  'log-out-outline': '⎋',
  // category icons
  'book-open': '📖',
  code: '</>',
  feather: '✎',
  briefcase: '💼',
  smile: '☺',
  cpu: '⚙',
  layout: '▤',
  user: '👤',
  globe: '🌐',
  bookmark: '🔖',
  calendar: '📅',
};

const Icon = ({ name, size = 16, color, style }) => (
  <Text
    allowFontScaling={false}
    style={[
      {
        fontSize: size,
        lineHeight: size * 1.25,
        color,
        textAlign: 'center',
        includeFontPadding: false,
        opacity: name === 'star-half' ? 0.55 : 1,
      },
      style,
    ]}
  >
    {GLYPHS[name] ?? '•'}
  </Text>
);

export const Ionicons = Icon;
export const Feather = Icon;
export default Icon;
