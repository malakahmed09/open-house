const Listing = require('../models/listing')

let index = (req,res) => {
    res.render('listings/index.ejs')
}

let newForm = (req,res) => {
    res.render('listings/new.ejs')
}
module.exports = {
    index , newForm
}