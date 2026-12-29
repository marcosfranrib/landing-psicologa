/* Tailwind theme config - load AFTER the Tailwind CDN script */
tailwind.config = {
      theme: {
        extend: {
          colors: {
            linen: '#F7F4EE',
            sand: '#EBE4D8',
            sage: '#2C3E35',
            'sage-light': '#3D5247',
            'sage-soft': '#6E8075',
            terracotta: '#C27A5A',
            'terracotta-dark': '#A86346',
            charcoal: '#1F2421',
          },
          fontFamily: {
            serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
            sans: ['"Plus Jakarta Sans"', 'sans-serif'],
          },
          animation: {
            'marquee': 'marquee 28s linear infinite',
            'spin-slow': 'spin 22s linear infinite',
            'float': 'float 6s ease-in-out infinite',
          },
          keyframes: {
            marquee: {
              '0%': { transform: 'translateX(0%)' },
              '100%': { transform: 'translateX(-50%)' },
            },
            float: {
              '0%, 100%': { transform: 'translateY(0px)' },
              '50%': { transform: 'translateY(-10px)' },
            }
          }
        }
      }
    }
