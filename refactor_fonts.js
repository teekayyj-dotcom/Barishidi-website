const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');

const classMap = {
  'text-xs': 'text-base',
  'text-sm': 'text-lg',
  'text-base': 'text-xl',
  'text-lg': 'text-2xl',
  'text-xl': 'text-2xl',
  'text-2xl': 'text-3xl',
  'text-3xl': 'text-4xl',
  'text-4xl': 'text-5xl',
  'text-5xl': 'text-6xl',
  'text-[10px]': 'text-[14px]',
  'text-[11px]': 'text-[15px]',
  'text-[12px]': 'text-[16px]',
  'text-[13px]': 'text-[17px]',
  'text-[14px]': 'text-[18px]',
  'text-[15px]': 'text-[19px]',
  'text-[16px]': 'text-[20px]',
  'text-[18px]': 'text-[22px]',
  'text-[20px]': 'text-[24px]',
  'text-[22px]': 'text-[26px]',
  'text-[24px]': 'text-[28px]',
  'text-[28px]': 'text-[32px]',
  'text-[34px]': 'text-[38px]',
};

// ... Wait, a simple string replacement might be dangerous ...
