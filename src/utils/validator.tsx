const regexEmail = new RegExp(/^[\w-\\.]+@([\w-]+\.)+[\w-]{2,4}$/g);
const regexPhone = new RegExp(/^(\+62|62|0)8[1-9][0-9]{6,9}$/g);
const regexAlphanumeric = new RegExp(/^[a-z0-9]+$/g);
const regexAlphanumericSymbol = new RegExp(/^[a-zA-Z0-9@#$_%&*+?!-]+$/g);
const regexNumeric = new RegExp(/^[0-9]+$/g);
const regexMinChar = new RegExp(/^.{8,}$/g);

const needInput = { required: true, message: 'Harap isi bagian ini' };
const emailPattern = { pattern: regexEmail, message: 'Email tidak valid' };
const phonePattern = {
  pattern: regexPhone,
  message: 'Nomor Telepon tidak valid',
};
const minCharPattern = { pattern: regexMinChar, message: 'Minimal 8 karakter' };
const alphanumericPattern = {
  pattern: regexAlphanumeric,
  message: 'Hanya boleh menggunakan angka dan huruf',
};
const alphanumericSymbolPattern = {
  pattern: regexAlphanumericSymbol,
  message: 'Hanya boleh menggunakan angka, huruf, symbol',
};
const numericPattern = {
  pattern: regexNumeric,
  message: 'Hanya boleh menggunakan angka',
};
const passwordValidator = ({ getFieldValue }: any) => ({
  validator(_: any, value: any) {
    if (!value || getFieldValue('password') === value) {
      return Promise.resolve();
    }
    return Promise.reject(new Error('Password tidak sama'));
  },
});

export {
  needInput,
  emailPattern,
  phonePattern,
  alphanumericPattern,
  alphanumericSymbolPattern,
  numericPattern,
  minCharPattern,
  passwordValidator,
};
