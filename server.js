import express from 'express';
import db from './db.js';
import Person from './models/person.js'; // Use uppercase for model
import Menuitem from './models/menuitem.js';

const app = express();
app.use(express.json());

app.get('/', function (req, res)  {
  res.send('welcome to my hotel')
})




//import the router file
import personRoutes from './routes/personRoutes.js';
import menuitemRoutes from './routes/menuitemRoutes.js';

//use the routers
app.use('/person', personRoutes);
app.use('/menuitem', menuitemRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000')
});