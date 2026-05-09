

export const getAppTheme = (mode) => ({
    
    palette: {
        // تحديد الوضع: إما 'light' أو 'dark'
        mode: mode === 'light' ? 'light' : 'dark',
        primary: {
            main: mode === 'light' ? '#1976d2' : '#ffffff', // أزرق خفيف للفاتح وأبيض للداكن
        },
        background: {
            // الألوان بناءً على تجربة المستخدم في الفيديو
            default: mode === 'light' ? '#f0f2f5' : '#000000',
            paper: mode === 'light' ? '#ffffff' : 'rgba(255, 255, 255, 0.05)', 
        },
        text: {
            primary: mode === 'light' ? '#000000' : '#ffffff',
            secondary: mode === 'light' ? '#4f4f4f' : '#b0b0b0',
        },
    },

    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                backgroundImage: 'none',
                borderRadius: 16,
                backdropFilter: 'blur(10px)',
                // إطار خفيف جداً يظهر في الوضعين ليعزز شكل البطاقات
                border: mode === 'light' 
                    ? '' 
                    : '1px solid rgba(255, 255, 255, 0.1)',
                },
            },
        },
        MuiButton: {
            styleOverrides: {
                root: {
                borderRadius: 12,
                textTransform: 'none',
                },
            },
        },
        // تخصيص شريط البحث ليكون متناسقاً
        MuiInputBase: {
            styleOverrides: {
                root: {
                // fontSize: '0.9rem',
                },
            },
        },
    },
});