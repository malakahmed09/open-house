const Listing = require('../models/listing')

let index = async (req,res) => {
    const allListings = await Listing.find()
    console.log(allListings)
    res.render('listings/index.ejs' , { listings: allListings })
}

let newForm = (req,res) => {
    res.render('listings/new.ejs')
}

let create = async (req, res) => {
        if (req.body.image === '') {
        delete req.body.image
    }

    let newListing = await Listing.create(req.body)
    console.log(newListing)
    res.redirect('/listings')
}

let show = async (req, res) => {
    console.log(req.params.listingId)
    let foundListing = await Listing.findById(req.params.listingId)
    if (!foundListing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }
    res.render('listings/show.ejs', { listing: foundListing })
}


module.exports = {
    index , newForm , create , show
}