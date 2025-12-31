import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Premium Dark Palette
const palette = {
  mode: 'dark' as const,
  primary: {
    main: '#ffffff', // Stark white for primary actions/text against dark
    light: '#f0f0f0',
    dark: '#b0b0b0',
  },
  secondary: {
    main: '#888888', // Muted gray for secondary elements
  },
  background: {
    default: '#0a0a0a', // Deep black-gray, not pure black
    paper: '#111111',   // Slightly lighter for cards/sections
  },
  text: {
    primary: '#ffffff',
    secondary: '#888888',
  },
  error: {
    main: '#ff3333',
  },
  success: {
    main: '#00cc66',
  },
};

// Typography with Inter (assuming installed/imported in index.scss or html)
const typography = {
  fontFamily: '"Inter", "Helvetica Neue", Arial, sans-serif',
  h1: {
    fontSize: '5rem',
    fontWeight: 700,
    letterSpacing: '-0.02em',
    lineHeight: 1.1,
  },
  h2: {
    fontSize: '3.5rem',
    fontWeight: 600,
    letterSpacing: '-0.01em',
    lineHeight: 1.2,
  },
  h3: {
    fontSize: '2.5rem',
    fontWeight: 600,
    lineHeight: 1.3,
  },
  h6: {
    fontWeight: 500,
    letterSpacing: '0.05em',
    textTransform: 'uppercase' as const,
    fontSize: '0.875rem',
  },
  button: {
    fontWeight: 500,
    letterSpacing: '0.02em',
    textTransform: 'none' as const, // No all-caps buttons by default
  },
};

let theme = createTheme({
  palette,
  typography,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollBehavior: 'smooth',
        },
        body: {
          background: palette.background.default,
          color: palette.text.primary,
          overflowX: 'hidden', // Prevent horizontal scroll from animations
          // Custom Scrollbar
          scrollbarWidth: 'thin',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: palette.background.default,
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: '#333',
            borderRadius: '4px',
            '&:hover': {
              backgroundColor: '#555',
            },
          },
          // Selection color
          '&::selection': {
            backgroundColor: '#ffffff',
            color: '#000000',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '2rem', // Pill shape
          padding: '10px 24px',
          fontSize: '1rem',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 4px 12px rgba(255,255,255,0.15)',
          },
        },
        contained: {
          backgroundColor: '#ffffff',
          color: '#000000',
          '&:hover': {
            backgroundColor: '#f0f0f0',
          },
        },
        outlined: {
          borderColor: 'rgba(255,255,255,0.3)',
          color: '#ffffff',
          '&:hover': {
            borderColor: '#ffffff',
            backgroundColor: 'rgba(255,255,255,0.05)',
          },
        },
      },
    },
    MuiContainer: {
      defaultProps: {
        maxWidth: 'xl',
      },
    },
  },
});

theme = responsiveFontSizes(theme);

export default theme;
