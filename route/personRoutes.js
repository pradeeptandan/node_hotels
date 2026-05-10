const express = require('express');
const router = express.Router();
const person = require('./../models/person');
const Person = require('./../models/person');

router.get('/', async (req, res) =>{ 
  try{
    const data = await person.find();
    console.log('data fetched');
    res.status(200).json(data);
  }catch(err){
    console.log(err);
  res.status(500).json({error: 'internal server error'});
  }
  }

)

router.get('/:workType',async(req, res) =>{
  try{
  const workType = req.params.workType;
  if(workType =='chef'|| workType == 'manager' || workType == 'waiter'){

  const response = await person.find({work: workType});
console.log('response fetched');
res.status(200).json(response);
}else{
  res.status(404).json({error:'Invalid work type'});
}
}catch(err){
    console.log(err);
  res.status(500).json({error: 'internal server error'});
  }
})
//POST route to add a person
router.post('/', async (req, res) =>{
  try{
    const data = req.body

    const newperson = new person(data);

    const response = await newperson.save();
    console.log('data saved');
    res.status(200).json(response);
  }
catch(err){
  console.log(err);
  res.status(500).json({error: 'internal server error'});
}

})

router.put('/:id', async(req, res)=>{
    try{
        const personID=req.params.id;
        const updatedPersonData = req.body;

        const response = await Person.findByIdAndUpdate(personID, updatedPersonData, {
          returnDocument: 'after', //return the update document
            runValidators: true, //Run Mongoose validation
        })

        if (!response) {
            return res.status(404).json({ error: 'person not found'});
        }

        console.log('data updated');
        res.status(200).json(response);
    }catch(err){
console.log(err);
res.status(500).json({error: 'internal server error'});

    }
    
}
)
router.delete('/:id', async(req, res)=>{
  try{
      const personID=req.params.id;
      
      const response = await Person.findByIdAndDelete(personID);
        if (!response) { 
            return res.status(404).json({ error: 'person not found'});
        }   
        console.log('data deleted');
        res.status(200).json({message: 'person deleted successfully'});
    }catch(err){
        console.log(err);
        res.status(500).json({error: 'internal server error'});
    }   

})

module.exports = router; 