const isValidEmail = (email) => {
  if (
    typeof email !== "string" ||
    !email.trim()
  ) {
    return false;
  }

  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
    email.trim()
  );
};

const isValidUUID = (value) => {
  if (typeof value !== "string") {
    return false;
  }

  return /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(
    value
  );
};

const isPositiveInteger = (value) => {
  const number = Number(value);

  return (
    Number.isInteger(number) &&
    number > 0
  );
};

const validateRequired = (
  data,
  fields
) => {
  const errors = {};

  fields.forEach((field) => {
    if (
      data[field] === undefined ||
      data[field] === null ||
      data[field] === ""
    ) {
      errors[field] = `${field} is required`;
    }
  });

  return errors;
};

module.exports = {
  isValidEmail,
  isValidUUID,
  isPositiveInteger,
  validateRequired,
};