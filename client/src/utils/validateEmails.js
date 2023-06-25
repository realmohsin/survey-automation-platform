const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

export default emailList => {
  const invalidEmails = emailList
    .split(',')
    .map(emailAddress => emailAddress.trim())
    .filter(emailAddress => emailRegex.test(emailAddress) === false);

  if (invalidEmails.length) {
    return `These emails are invalid: ${invalidEmails}`;
  }

  return;
};
