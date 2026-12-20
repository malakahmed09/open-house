const User = require('../models/user')
const bcrypt = require('bcrypt')

let home = (req, res) => {
    res.render('home.ejs',)
}

let signUp = (req, res) => {
    res.render('auth/sign-up.ejs', {
        title: 'Sign Up'
    })
}

let signUpForm = async (req, res) => {
    const userInDatabase = await User.findOne({ username: req.body.username })

    if (userInDatabase) {
        return res.render('error.ejs', { message: 'Username already taken.' })
    }

    if (req.body.password !== req.body.confirmPassword) {
        return res.render('error.ejs', { message: 'Passwords must match.' })
    }

    const hashedPassword = bcrypt.hashSync(req.body.password, 10)
    req.body.password = hashedPassword

    const createdUser = await User.create(req.body)

       req.session.user = {
        username: createdUser.username,
        _id: createdUser._id
    }

    req.session.save(() => {
        res.redirect("/");
    });
}

let signIn = (req, res) => {
    res.render('auth/sign-in.ejs', {
        title: 'Sign In'
    })
}

let signInForm = async (req, res) => {
    const userInDatabase = await User.findOne({ username: req.body.username })
    if (!userInDatabase) {
        return res.render('error.ejs', { message: 'Login failed. Please try again.' })
    }

    const validPassword = bcrypt.compareSync(
        req.body.password,
        userInDatabase.password
    )
    if (!validPassword) {
        return res.send('Login failed. Please try again.')
    }

    req.session.user = {
        username: userInDatabase.username,
        _id: userInDatabase._id
    }

    req.session.save(() => {
        res.redirect("/");
    });
}

let signOut = (req, res) => {
    req.session.destroy();
    res.redirect("/");
}

let showDashboard = (req, res) => {
    res.render('dashboard.ejs')
}
module.exports = {
    home, signUp, signUpForm, signIn, signInForm, signOut, showDashboard
}