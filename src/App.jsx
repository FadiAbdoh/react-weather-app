
import './App.css'

import { ThemeProvider, CssBaseline, createTheme, Container} from '@mui/material';
import { getAppTheme } from './components/theme';
import { useState, useEffect, useMemo } from 'react';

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

  const { i18n } = useTranslation();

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
  
  useEffect(() => {
    
    const API_KEY = "9f5fbae96821129460a3d5e77fd06d2c";
    const lat = 31.963158;
    const lon = 35.930359;
    const currentLang = i18n.language;
    ////CURRENT DAY
    axios.get("https://api.openweathermap.org/data/2.5/weather", {
      params: {
        lat: lat,
        lon: lon,
        appid: API_KEY,
        lang: currentLang

      }
    }
  )
    .then(function (response) {
      // console.log(response);
      const data = response.data;
      const picture = data.weather[0].icon;

      setInfo({ 
        temp: Math.round(data.main.temp - 272.15),
        feels_like: Math.round(data.main.feels_like - 272.15),
        humidity: Math.round(data.main.humidity),
        temp_max: Math.round(data.main.temp_max - 272.15),
        temp_min: Math.round(data.main.temp_min - 272.15),
        pressure: data.main.pressure,
        weahterMain: data.weather[0].main,
        wDescription: data.weather[0].description,
        icon: `https://openweathermap.org/img/wn/${picture}@2x.png`,
        windSpeed: data.wind.speed,
        
      })
    })
    .catch(function (error) {
      console.log(error);
    })
    .finally(function () {
      // always executed
    });

    // 5 days
    axios.get("https://api.openweathermap.org/data/2.5/forecast",
      {
        params: {
          lat: lat,
          lon: lon,
          appid: API_KEY,
          lang: currentLang
        }
      }
    ).then((response) => {
      // نأخذ قراءة واحدة لكل يوم (مثلاً الساعة 12 ظهراً)
      const filteredData = response.data.list.filter(item => item.dt_txt.includes("12:00:00"));
      setForecast(filteredData)
    })
    .catch(err => console.error("Error in forecast:", err));
  
  }, [i18n.language])

  useEffect(() => {
    const currentLang = i18n.language || localStorage.getItem("i18nextLng") || "en";
    document.body.dir = currentLang.startsWith('ar') ? 'rtl' : 'ltr';
  }, [i18n.language]);

  return (
    <>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Container maxWidth="md" sx={{
            pt: '18px',
            pb: '18px'
          }}>
          <nav>
            <Header openSetting={setOpenSettings}/>
          </nav>
          <main>
              <CurrentWeather info={info} />
              <Forecast7Days forecastArray={forecast} />
              <SettingsModal 
                open={openSettings} 
                onClose={() => {setOpenSettings(false)}}
                currentMode={mode}
                toggleTheme={toggleTheme}
              />
              
          </main>
        </Container>
        <footer></footer>
      </ThemeProvider>
    </>
  )
}

export default App


{/**
  <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ 
        minHeight: '100vh', 
        p: 2, 
        transition: '0.3s',
        background: theme.palette.background.default 
        }}>
          <Container maxWidth="sm">
            <Header onOpenSettings={() => setOpenSettings(true)} />
            <CurrentWeather />
            <Forecast7Days />
            
            <SettingsModal 
              open={openSettings} 
              onClose={() => setOpenSettings(false)} 
              currentMode={mode}
              setMode={toggleTheme}
            />
          </Container>
        </Box>
      </ThemeProvider>
  
  */}