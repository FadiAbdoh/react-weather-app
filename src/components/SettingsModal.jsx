

import { Dialog, DialogTitle, DialogContent, Button, Stack, Typography, IconButton, Box } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from 'react-i18next';

export default function SettingsModal({ open, onClose, currentMode, toggleTheme }) {

    const themeArray = ['dark', 'light'];
    const { t, i18n } = useTranslation();

    const handleLanguageChange = (lang) => {
        i18n.changeLanguage(lang);
        document.body.dir = lang === 'ar' ? 'rtl' : 'ltr';
    };

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth 
            maxWidth="xs"
        >
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                {t('settings')} {/* استخدام الترجمة هنا */}
                <IconButton onClick={onClose}><CloseIcon /></IconButton>
            </DialogTitle>
            <DialogContent>
                <Stack spacing={3} sx={{ mt: 1 }}>
                    
                    <Box>
                        <Typography gutterBottom>{t('theme')}</Typography>
                        <Stack direction="row" spacing={1} useFlexGap sx={{gap: '10px'}}>
                            {
                                themeArray.map((mode) => (
                                    <Button 
                                        key={mode} 
                                        variant={currentMode === mode ? "contained" : "outlined"}
                                        onClick={() => toggleTheme(mode)}
                                        fullWidth
                                    >
                                        {t(mode)} {/* ترجمة dark و light */}
                                    </Button>
                                ))
                            }
                        </Stack>
                    </Box>
                    <Box>
                        <Typography gutterBottom>{t('language')}</Typography>
                        <Stack direction="row" spacing={1} useFlexGap sx={{gap: '10px'}}>
                            <Button 
                                variant={i18n.language === 'en' ? "contained" : "outlined"} 
                                fullWidth
                                onClick={() => handleLanguageChange('en')}
                            >
                                English
                            </Button>
                            <Button 
                                variant={i18n.language === 'ar' ? "contained" : "outlined"} 
                                fullWidth
                                onClick={() => handleLanguageChange('ar')}
                            >
                                العربية
                            </Button>
                        </Stack>
                    </Box>
                </Stack>
            </DialogContent>
        </Dialog>
    );
}


// const SettingsModal = ({ open, onClose, currentMode, setMode }) => {
//     return (
//         <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
    //         <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    //             Settings
    //             <IconButton onClick={onClose}><CloseIcon /></IconButton>
    //         </DialogTitle>
//         <DialogContent>
//             <Stack spacing={3} sx={{ mt: 1 }}>
//             <Box>
                // <Typography gutterBottom>Theme</Typography>
                // <Stack direction="row" spacing={1}>
                // {['dark', 'light', 'navy'].map((m) => (
                //     <Button 
                //     key={m} 
                //     variant={currentMode === m ? "contained" : "outlined"}
                //     onClick={() => setMode(m)}
                //     fullWidth
                //     >
                //     {m}
                //     </Button>
                // ))}
                // </Stack>
//             </Box>
            
//             <Box>
//                 <Typography gutterBottom>Language</Typography>
//                 <Stack direction="row" spacing={1}>
//                 <Button variant="contained" fullWidth>English</Button>
//                 <Button variant="outlined" fullWidth>arabic</Button>
//                 </Stack>
//             </Box>
//             </Stack>
//         </DialogContent>
//         </Dialog>
//     );
// };

// export default SettingsModal;