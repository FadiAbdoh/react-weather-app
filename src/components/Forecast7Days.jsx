
import { Paper, Typography, Box, Stack } from '@mui/material';
import moment from 'moment';
import { useTranslation } from 'react-i18next';
// استيراد اللغات المطلوبة لـ moment
import 'moment/locale/ar'; 

const Forecast7Days = ({ forecastArray }) => {
    const { t, i18n } = useTranslation();

    // تحديث لغة moment لتطابق لغة التطبيق الحالية
    moment.locale(i18n.language);

    return (
        <Box sx={{ mt: 5 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
                {t('forecast_title')}
            </Typography>
            <Stack spacing={1}>
                {forecastArray.map((item, index) => (
                    <Paper key={index} elevation={0} sx={{ 
                        p: 2, 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        backgroundColor: 'background.paper', 
                        gap: 2,
                        borderRadius: '16px',
                        border: '1px solid',
                        borderColor: 'divider',
                    }}>
                        {/* التاريخ واليوم */}
                        <Stack 
                            direction={'row'} 
                            spacing={1} 
                            sx={{ minWidth: i18n.language === 'ar' ? '100px' : '85px' }}
                        >
                            <Typography variant='caption' sx={{ color: 'text.secondary' }}>
                                {moment(item.dt_txt).format('DD/MM')} 
                            </Typography>
                            <Typography variant='caption' sx={{ fontWeight: 'bold', margin: '0px 5px !important' }}>
                                {moment(item.dt_txt).format('ddd')}
                            </Typography>
                        </Stack>
                        
                        {/* حالة الطقس */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1, justifyContent: 'center'}}>
                            <img 
                                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`} 
                                alt="status" 
                                style={{ width: '30px' }} 
                            />
                            <Typography variant="body2" sx={{ color: "text.secondary", textTransform: 'capitalize' }}>
                                
                                {item.weather[0].description}
                            </Typography>
                        </Box>

                        {/* درجة الحرارة */}
                        <Typography fontWeight="bold" sx={{ minWidth: '30px', textAlign: 'right' }}>
                            
                            {Math.round(item.main.temp - 273.15)}°
                        </Typography>
                    </Paper>
                ))}
            </Stack>
        </Box>
    );
};

export default Forecast7Days;
