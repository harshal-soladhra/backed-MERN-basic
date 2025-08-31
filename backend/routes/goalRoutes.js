const express = require('express');
const router = express.Router();
const { getGoals,setGoals,updateGoals,deletGoals } = require('../controllers/goalController');

router.get('/', getGoals);

router.post('/', setGoals);

router.put('/:id',updateGoals)

router.delete('/:id',deletGoals)

module.exports = router;