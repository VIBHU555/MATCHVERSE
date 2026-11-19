import { useState } from 'react';

export function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const allErrors = validate(values);
  const errors = {};
  Object.keys(allErrors).forEach((name) => {
    if (allErrors[name] && (submitted || touched[name])) errors[name] = allErrors[name];
  });

  function setValue(name, value) {
    setValues((old) => ({ ...old, [name]: value }));
  }
  function handleChange(event) {
    setValue(event.target.name, event.target.value);
  }
  function handleBlur(event) {
    setTouched((old) => ({ ...old, [event.target.name]: true }));
  }
  function handleSubmit(onValid) {
    return async (event) => {
      event.preventDefault();
      setSubmitted(true);
      if (Object.values(validate(values)).some(Boolean)) return;
      await onValid(values);
    };
  }
  return { values, errors, setValue, handleChange, handleBlur, handleSubmit };
}
