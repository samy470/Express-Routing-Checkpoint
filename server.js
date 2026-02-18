const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

const workingHoursMiddleware = (req, res, next) => {
    const date = new Date();
    const day = date.getDay(); 
    const hour = date.getHours();

    const isWorkingDay = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWorkingDay && isWorkingHour) {
        next(); 
    } else {
        res.status(503).render('unavailable', { 
            title: 'Service Unavailable',
            message: 'The website is only available during working hours (Monday to Friday, 9 AM to 5 PM).'
        });
    }
};

app.use(workingHoursMiddleware);

app.get('/', (req, res) => {
    res.render('home', { 
        title: 'Home',
        currentPage: 'home'
    });
});

app.get('/services', (req, res) => {
    res.render('services', { 
        title: 'Our Services',
        currentPage: 'services'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', { 
        title: 'Contact Us',
        currentPage: 'contact'
    });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});