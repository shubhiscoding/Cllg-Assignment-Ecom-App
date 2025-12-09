/**
 * Validate name is not empty
 */
export const validateName = (name: string): { isValid: boolean; error?: string } => {
  const trimmedName = name.trim();
  if (trimmedName.length === 0) {
    return { isValid: false, error: 'Name is required' };
  }
  if (trimmedName.length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters' };
  }
  return { isValid: true };
};

/**
 * Validate phone number
 */
export const validatePhone = (phone: string): { isValid: boolean; error?: string } => {
  const trimmedPhone = phone.trim();
  if (trimmedPhone.length === 0) {
    return { isValid: false, error: 'Phone number is required' };
  }
  // Remove all non-digit characters
  const digits = trimmedPhone.replace(/\D/g, '');
  if (digits.length < 10) {
    return { isValid: false, error: 'Phone number must be at least 10 digits' };
  }
  return { isValid: true };
};

/**
 * Validate address is not empty
 */
export const validateAddress = (address: string): { isValid: boolean; error?: string } => {
  const trimmedAddress = address.trim();
  if (trimmedAddress.length === 0) {
    return { isValid: false, error: 'Address is required' };
  }
  if (trimmedAddress.length < 10) {
    return { isValid: false, error: 'Please enter a complete address' };
  }
  return { isValid: true };
};
