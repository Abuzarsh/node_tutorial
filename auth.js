const person = require('./models/person');
const passport = require('passport');   
const LocalStrategy = require('passport-local').Strategy;

passport.use(new LocalStrategy(async(USERNAME , password , done)=>{
   try{
        console.log("recived creds" , USERNAME , password);
        const user =  await person.findOne({username : USERNAME});
        if(!user){ 
            return done(null , false ,{message : 'Incorrect username'});
        }
        const Ispassword = user.password === password ? true  : false;
        if(Ispassword){
            return done(null ,user)
        }
        else{
            return done(null , false , {message : 'Incorrect password'});
        }
    }catch(err){
        return done(err);
    }   
}))


