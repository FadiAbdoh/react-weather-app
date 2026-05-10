
import './App.css'

import { ThemeProvider, CssBaseline, createTheme, Container} from '@mui/material';
import { getAppTheme } from './components/theme';
import { useState, useEffect, useMemo } from 'react';
import { Alert, Snackbar } from '@mui/material';

import axios from 'axios';

import { useTranslation } from 'react-i18next';

import Header from './components/Header';
import CurrentWeather from './components/CurrentWeather';
import Forecast7Days from './components/Forecast7Days';
import SettingsModal from './components/SettingsModal';

function App() {

  // THEME SETTING
  // 1. State for theme mode
  const [mode, setMode] = useState(() => {
    const savedMode = localStorage.getItem("themeMode");
    return savedMode ? savedMode : "dark"; // إذا مفيش إشي مخزن، استعمل dark
  });

  useEffect(() => {
    localStorage.setItem("themeMode", mode);
  }, [mode]);

  // 2. change theme mode
  const toggleTheme = () => {
    setMode((prevMode) => (prevMode === "light" ? "dark" : "light"));
  };

  // الـ useMemo بتعتمد على تغير المود);
  const theme = useMemo(() => createTheme(getAppTheme(mode)), [mode])
  // ENDDDDDDDDDDD THEME SETTING

  // SETTING MODAL
  const [openSettings, setOpenSettings] = useState(false);

  const {t , i18n } = useTranslation();

  // API 
  const [info, setInfo] = useState({
    temp: 0,
    feels_like: 0,
    humidity: 0,
    temp_max: 0,
    temp_min: 0,
    weahterMain: '',
    wDescription: '',
    windSpeed: 0,
    pressure: 0,
    icon: null,
  })
  const [forecast, setForecast] = useState([]);
  
  const [ city, setCity ] = useState('Amman');

  const [error, setError] = useState(false);

  useEffect(() => {
    
    const API_KEY = "9f5fbae96821129460a3d5e77fd06d2c";
    const q = city;
    const currentLang = i18n.language;
    if (!q) return;
    ////CURRENT DAY
    axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        q: q,
        appid: API_KEY,
        lang: currentLang,
        units: 'metric',
      }
    }
  )
    .then(function (response) {
      // console.log(response);
      setError(false);
      const data = response.data;
      const picture = data.weather[0].icon;

      setInfo({ 
        temp: Math.round(data.main.temp),
        feels_like: Math.round(data.main.feels_like),
        humidity: Math.round(data.main.humidity),
        temp_max: Math.round(data.main.temp_max),
        temp_min: Math.round(data.main.temp_min),
        pressure: data.main.pressure,
        weahterMain: data.weather[0].main,
        wDescription: data.weather[0].description,
        icon: `https://openweathermap.org/img/wn/${picture}@2x.png`,
        windSpeed: data.wind.speed,
        
      })
      // console.log(info);
    })
    .catch(function (error) {
      console.error("City not found or API error", error)
      setError(true);
    })
    .finally(function () {
      // always executed
    });

    // 5 days
    axios.get("https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          q: q,
          appid: API_KEY,
          lang: currentLang,
          units: 'metric',
        }
      }
    ).then((response) => {
      // نأخذ قراءة واحدة لكل يوم (مثلاً الساعة 12 ظهراً)
      const filteredData = response.data.list.filter(item => item.dt_txt.includes("12:00:00"));
      setForecast(filteredData)
    })
    .catch(err => console.error("Error in forecast:", err));
  
  }, [city, i18n.language])

  useEffect(() => {
    const currentLang = i18n.language || localStorage.getItem("i18nextLng") || "en";
    document.body.dir = currentLang.startsWith('ar') ? 'rtl' : 'ltr';
  }, [i18n.language]);

  const handleCloseError = (event, reason) => {
    if (reason === 'clickaway') return;
    setError(false);
  };

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="md" sx={{
            pt: '18px',
            pb: '18px'
          }}>
          <nav>
            <Header openSetting={setOpenSettings} city={city} setCity={setCity}/>
          </nav>
          <main>
              <CurrentWeather info={info} city={city}/>
              <Forecast7Days forecastArray={forecast} />
              <SettingsModal 
                open={openSettings} 
                onClose={() => {setOpenSettings(false)}}
                currentMode={mode}
                toggleTheme={toggleTheme}
              />
              
          </main>
          <Snackbar 
            open={error} 
            autoHideDuration={4000} 
            onClose={handleCloseError}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
          >
            <Alert onClose={handleCloseError} severity="error" variant="filled" sx={{ width: '100%' }}>
              {t('city_not_found')} {/* ترجمة: "المدينة غير موجودة!" */}
            </Alert>
          </Snackbar>

        </Container>
        <footer></footer>
      </ThemeProvider>
    </>
  )
}

export default App

