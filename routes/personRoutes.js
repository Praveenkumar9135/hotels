import express from "express";
import Person from "../models/person.js";

const router = express.Router();

//post route a to add a person
router.post('/', async(req, res) => { // use lowercase route
  try{
    const data = req.body;
    const newPerson = new Person(data);
    const response = await newPerson.save();
    console.log('data saved', response);
    res.status(201).json(response);
  }
  catch(err){
    console.log(err);
    res.status(500).json({error:'Internal server error'});
  }
});


//GET method to get the person
router.get('/',async(req,res)=>{
  try{
    const data= await Person.find();
    console.log('data fetched');
    res.status(200).json(data);
  }
  catch(err){
    console.log(err);
    res.status(500).json({error:'Internal server error'});

  }
});

router.get('/:workType',async(req,res)=>{
  const workType=req.params.workType;
try{
  if(workType =='chef'|| workType=='waiter'|| workType=='manager'){
    
    const response = await Person.find({work:workType})
    console.log('response fetched');
    res.status(200).json(response);

} else{
    res.status(400).json({error:'Invalid work type'});
  }

}
catch(err){
  console.log(err);
    res.status(500).json({error:'Internal server error'});
}
})

router.put('/:id', async (req, res) => {
  try {
    const personId = req.params.id;
    const updatepersonData = req.body;

    const response = await Person.findByIdAndUpdate(personId, updatepersonData, {
      new: true,
      runValidators: true
    });
    if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }
    console.log('data updated');
    res.status(200).json(response);
  }
  catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal server error' });

  }
});

export default router;

router.delete('/:id', async (req, res) =>{
  try{
    const personId = req.params.id;
    const response = await Person.findByIdAndDelete(personId);
     if (!response) {
      return res.status(404).json({ error: 'Person not found' });
    }
    console.log('data deleted');
    res.status(200).json({message:'Person deleted successfully'});

  }
  catch(err){
     console.log(err);
    res.status(500).json({ error: 'Internal server error' });

  }

})
