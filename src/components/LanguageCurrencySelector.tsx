import React, { useState } from "react";
import {
  Box,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Divider,
  Stack,
  useTheme,
  alpha,
} from "@mui/material";
import LanguageIcon from "@mui/icons-material/Language";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { setLanguage, setCurrency } from "../redux/slices/preferencesSlice";
import type { RootState } from "../redux/store/store";

const languages = [
  { code: "en", name: "English", flag: "🇺🇸" },
  { code: "es", name: "Español", flag: "🇪🇸" },
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "de", name: "Deutsch", flag: "🇩🇪" },
  { code: "ar", name: "العربية", flag: "🇸🇦" },
];

const currencies = [
  { code: "INR", symbol: "₹", name: "Indian Rupee" },
  { code: "USD", symbol: "$", name: "US Dollar" },
  { code: "EUR", symbol: "€", name: "Euro" },
  { code: "GBP", symbol: "£", name: "British Pound" },
  { code: "JPY", symbol: "¥", name: "Japanese Yen" },
  { code: "AED", symbol: "د.إ", name: "UAE Dirham" },
  { code: "SAR", symbol: "ر.س", name: "Saudi Riyal" },
];

interface LanguageCurrencySelectorProps {
  isTransparent?: boolean;
}

const LanguageCurrencySelector: React.FC<LanguageCurrencySelectorProps> = ({ isTransparent = false }) => {
  const theme = useTheme();
  const { i18n } = useTranslation();
  const dispatch = useDispatch();
  const { language, currency } = useSelector((state: RootState) => state.preferences);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = (langCode: string) => {
    dispatch(setLanguage(langCode));
    i18n.changeLanguage(langCode);
    handleClose();
  };

  const handleCurrencyChange = (currCode: string) => {
    dispatch(setCurrency(currCode));
    handleClose();
  };

  const currentLanguage = languages.find((lang) => lang.code === language) || languages[0];
  const currentCurrency = currencies.find((curr) => curr.code === currency) || currencies[0];

  return (
    <>
      <IconButton
        onClick={handleClick}
        sx={{
          p: 1.5,
          borderRadius: 2,
          backgroundColor: open ? alpha(isTransparent ? theme.palette.common.white : theme.palette.primary.main, 0.15) : alpha(isTransparent ? theme.palette.common.white : theme.palette.primary.main, 0.08),
          border: `1px solid ${alpha(isTransparent ? theme.palette.common.white : theme.palette.primary.main, 0.2)}`,
          color: isTransparent ? 'white' : theme.palette.primary.main,
          transition: 'all 0.2s ease',
          "&:hover": {
            backgroundColor: alpha(isTransparent ? theme.palette.common.white : theme.palette.primary.main, 0.15),
            transform: 'scale(1.05)',
          },
        }}
      >
        <Stack direction="row" spacing={0.5} alignItems="center">
          <LanguageIcon sx={{ fontSize: 20, color: isTransparent ? 'white' : theme.palette.primary.main }} />
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: isTransparent ? 'white' : theme.palette.text.primary,
              fontSize: "13px",
              display: { xs: 'none', sm: 'block' }
            }}
          >
            {currentLanguage.flag} {currentCurrency.code}
          </Typography>
        </Stack>
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
        PaperProps={{
          sx: {
            mt: 1.5,
            minWidth: 240,
            borderRadius: 3,
            boxShadow: `0 8px 32px ${alpha(theme.palette.common.black, 0.12)}`,
            border: `1px solid ${theme.palette.divider}`,
            overflow: 'visible',
            '&::before': {
              content: '""',
              display: 'block',
              position: 'absolute',
              top: 0,
              right: 20,
              width: 10,
              height: 10,
              bgcolor: 'background.paper',
              transform: 'translateY(-50%) rotate(45deg)',
              borderLeft: `1px solid ${theme.palette.divider}`,
              borderTop: `1px solid ${theme.palette.divider}`,
            },
          },
        }}
      >
        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography
            variant="overline"
            sx={{
              fontWeight: 700,
              color: theme.palette.text.secondary,
              fontSize: "11px",
              letterSpacing: "0.5px",
            }}
          >
            Language
          </Typography>
        </Box>
        {languages.map((lang) => (
          <MenuItem
            key={lang.code}
            onClick={() => handleLanguageChange(lang.code)}
            sx={{
              px: 2,
              py: 1.2,
              backgroundColor: language === lang.code ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
              "&:hover": {
                backgroundColor: alpha(theme.palette.primary.main, 0.12),
              },
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center" width="100%">
              <Typography fontSize="20px">{lang.flag}</Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: language === lang.code ? 600 : 400,
                  color: language === lang.code ? theme.palette.primary.main : theme.palette.text.primary,
                }}
              >
                {lang.name}
              </Typography>
            </Stack>
          </MenuItem>
        ))}

        <Divider sx={{ my: 1 }} />

        <Box sx={{ px: 2, py: 1.5 }}>
          <Typography
            variant="overline"
            sx={{
              fontWeight: 700,
              color: theme.palette.text.secondary,
              fontSize: "11px",
              letterSpacing: "0.5px",
            }}
          >
            Currency
          </Typography>
        </Box>
        {currencies.map((curr) => (
          <MenuItem
            key={curr.code}
            onClick={() => handleCurrencyChange(curr.code)}
            sx={{
              px: 2,
              py: 1.2,
              backgroundColor: currency === curr.code ? alpha(theme.palette.primary.main, 0.08) : 'transparent',
              "&:hover": {
                backgroundColor: alpha(theme.palette.primary.main, 0.12),
              },
            }}
          >
            <Stack direction="row" spacing={1.5} alignItems="center" width="100%">
              <Typography
                variant="body2"
                sx={{
                  fontWeight: 600,
                  minWidth: 30,
                  color: theme.palette.text.secondary,
                }}
              >
                {curr.symbol}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  fontWeight: currency === curr.code ? 600 : 400,
                  color: currency === curr.code ? theme.palette.primary.main : theme.palette.text.primary,
                }}
              >
                {curr.code} - {curr.name}
              </Typography>
            </Stack>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguageCurrencySelector;

