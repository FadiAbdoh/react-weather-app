

import { Typography, Box, Grid, Stack } from '@mui/material';
import { useTranslation } from 'react-i18next';
import LocationCityIcon from '@mui/icons-material/LocationCity';

export default function CurrentWeather({ info, city }) {
    const { t } = useTranslation();

    return (
        <Box sx={{ textAlign: 'center', margin: '30px 0px' }}>
            <Stack direction={'row'} sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: '10px'
            }}>
                <Typography variant='h1' sx={{
                    textTransform: 'capitalize',
                    fontSize: '20px',
                    mb: '20px',
                    fontWeight: 'bold',
                    color: 'text.primary'
                }}>
                    {city}
                </Typography>
                <LocationCityIcon></LocationCityIcon>
            </Stack>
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
                    textTransform: 'capitalize',
                    backgroundColor: 'background.paper'
                }}
            >
                {info.wDescription}
                <img src={info.icon} alt="weather icon" style={{ width: '80px', height: '80px' }} />
            </Typography>

            {/* درجة الحرارة الكبيرة */}
            <Typography variant='h1' sx={{ fontSize: { xs: '5rem', md: '7rem' }, fontWeight: 500, backgroundColor: 'background.paper' }}>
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
