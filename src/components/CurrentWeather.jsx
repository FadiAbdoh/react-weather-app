

import { Typography, Box, Grid } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function CurrentWeather({ info }) {
    const { t } = useTranslation();

    return (
        <Box sx={{ textAlign: 'center', margin: '30px 0px' }}>
            {/* وصف الطقس والأيقونة */}
            <Typography 
                variant='h6' 
                component='h2' 
                sx={{
                    color: 'text.secondary',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '10px',
                    textTransform: 'capitalize'
                }}
            >
                {info.wDescription}
                <img src={info.icon} alt="weather icon" style={{ width: '80px', height: '80px' }} />
            </Typography>

            {/* درجة الحرارة الكبيرة */}
            <Typography variant='h1' sx={{ fontSize: { xs: '5rem', md: '7rem' }, fontWeight: 500 }}>
                {info.temp}°
            </Typography>

            {/* تفاصيل الطقس (Grid مستجيب) */}
            <Grid container spacing={2} sx={{ mt: 4, justifyContent: 'space-evenly' }}>

                <Box className={'box'} sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>{t('Feels Like')}</Typography>
                    <Typography variant="h6">{info.feels_like}°</Typography>
                </Box>
                <Box className={'box'} sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>{t('Humidity')}</Typography>
                    <Typography variant="h6">
                        {info.humidity} %
                    </Typography>
                </Box>
                <Box className={'box'} sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>{t('Wind Speed')}</Typography>
                    <Typography variant="h6">
                        {(info.windSpeed * 3.6).toFixed(1)} km/h
                    </Typography>
                </Box>
                <Box className={'box'} sx={{ textAlign: 'center' }}>
                    <Typography variant="body2" sx={{color: "text.secondary"}}>{t('Pressure')}</Typography>
                    <Typography variant="h6">
                        {info.pressure} hPa
                    </Typography>
                </Box>
            </Grid>
        </Box>    
    );
}
