import express from "express";
import Menuitem from "../models/menuitem.js";



const router = express.Router();

//post method to add a menu item
router.post('/', async(req, res) => { // use lowercase route
  try{
    const data = req.body;
    const newMenuitem = new Menuitem(data);
    const response = await newMenuitem.save();
    console.log('data saved', response);
    res.status(201).json(response);
  }
  catch(err){
    console.log(err);
    res.status(500).json({error:'Internal server error'});
  }
});
//get method to get the menu items
router.get('/',async(req,res)=>{
  try{
    const data= await Menuitem.find();
    console.log('data fetched');
    res.status(200).json(data);
  }
  catch(err){
    console.log(err);
    res.status(500).json({error:'Internal server error'});
  }
});
//commit added for testing purpose
export default router;