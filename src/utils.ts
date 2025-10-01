import { debounce } from "@mui/material";

export const debouncedFetcher = (
  fetcher: (data?: any) => void,
  delay: number =300
) => {
  return debounce(fetcher, delay);
};