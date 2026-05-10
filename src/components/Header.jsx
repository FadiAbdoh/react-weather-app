

import { Box, InputBase, Paper } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import TuneIcon from '@mui/icons-material/Tune';
import { useTranslation } from 'react-i18next'; // 1. استيراد المكتبة
import { useState } from 'react';

export default function Header(props) {
    const { t, i18n } = useTranslation(); // 2. استدعاء الدالة

    const [inputValue, setInputValue] = useState('');
    const handleSearch = (e) => {
        if (e.key === 'Enter' && inputValue.trim() !== "") {
            props.setCity(inputValue); // تحديث المدينة في المكون الأب
            setInputValue('');
        }
    };
    return (
        <Box sx={{}}>
            <Paper sx={{
                display: 'flex',
                alignItems: 'center',
                p: '5px 10px',
                gap: 1,
                bgcolor: 'background.paper',
                boxShadow: 'none',
                borderRadius: '12px',
                border: '1px solid',
                borderColor: 'divider'
            }}>
                <SearchIcon sx={{
                    cursor: 'pointer',
                    color: 'text.secondary'
                }} />
                
                <InputBase sx={{
                    flex: '1',
                    ml: i18n.language === 'en' ? '10px' : 0,
                    mr: i18n.language === 'ar' ? '10px' : 0,
                    color: 'text.primary',
                    fontSize: '0.95rem',
                }}
                // 3. استخدام الترجمة للـ Placeholder
                placeholder={(inputValue) ? (inputValue) : t('search_placeholder')}
                inputProps={{ 'aria-label': 'search city' }}
                value={inputValue}
                onChange={(e) => {
                    setInputValue(e.target.value)
                }}
                onKeyDown={handleSearch}
                />

                <TuneIcon sx={{
                    cursor: 'pointer',
                    color: 'text.secondary',
                    '&:hover': { color: 'primary.main' }
                }}
                onClick={() => {props.openSetting(true)}} />
            </Paper>
        </Box>
    )
}
