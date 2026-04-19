export const DEFAULT_APP_NAME = 'DigitalinID Mail';

export const normalizeAppName = (value: unknown) => {
  if (typeof value !== 'string') return '';
  return value.trim();
};
