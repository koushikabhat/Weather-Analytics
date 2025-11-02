const app = require('./app');
require('dotenv').config();
const PORT = process.env.PORT || 3000;


// import routes
const weatherRoutes = require('./routes/weatherRoutes');
const authRoutes = require('./routes/authRoutes');



// use routes
app.use('/api/weather', weatherRoutes);
app.use('/api/auth', authRoutes);



// health check
app.get('/', (req, res) => {
  res.send('Weather Analytics Dashboard Backend is running successfully!');
});




app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
