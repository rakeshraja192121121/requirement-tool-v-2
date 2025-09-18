export const queryParamsGenerator = (baseUrl: string, values: any) => {
  const queryParams = new URLSearchParams();
  Object.keys(values).forEach((key) => {
    if (values[key] !== undefined && values[key] !== null) {
      queryParams.append(key, values[key]);
    }
  });
  return `${baseUrl}${
    queryParams.toString() ? `?${queryParams.toString()}` : ''
  }`;
};
