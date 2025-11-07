export function booleanEnv(value) {
  if (!value) return false;
  const lowerCaseValue = value.toLowerCase();
  return lowerCaseValue === 'true' ? true : lowerCaseValue === 'false' ? false : value;
}

export function useEnv(name) {
  const Env = import.meta.env;
  const { VITE_API_URL, VITE_USE_MOCK, VITE_MOCK_URL } = Env;

  const env = {
    apiUrl: VITE_USE_MOCK ? booleanEnv() : '',
    useMock: VITE_USE_MOCK ? booleanEnv(VITE_USE_MOCK) : false,
    mockUrl: VITE_USE_MOCK ? booleanEnv(VITE_MOCK_URL) : '',
    ...Env,
  };

  if (name) {
    return env[name];
  } else {
    return env;
  }
}
