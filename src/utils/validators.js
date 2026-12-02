export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validateCheckoutForm = (form) => {
  const errors = {};

  if (!form.fullName || form.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required';
  }

  if (!form.email || !validateEmail(form.email)) {
    errors.email = 'Valid email is required';
  }

  if (!form.address || form.address.trim().length < 5) {
    errors.address = 'Street address is required';
  }

  if (!form.city || form.city.trim().length < 2) {
    errors.city = 'City is required';
  }

  if (!form.zipCode || form.zipCode.trim().length < 4) {
    errors.zipCode = 'Valid postal / ZIP code is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
