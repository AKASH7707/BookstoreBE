const jwt = require('jsonwebtoken');

const jwtAdminMiddleware = (req, res, next) => {
    try {
        let token = req.headers.authorization.split(' ')[1];
        let decodedData = jwt.decode(token, process.env.jwtSecret);

        if(decodedData){
            if (decodedData.userType == "admin") {
                req.userMail = decodedData.email;
                next();
            } else {
                res.status(403).json({ message : "This Operation can only be done by admin"});
            }
        }else{
            res.status(401).message({ message : "Invalid token, please login again"});
        }
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'Something went wrong when while validating token'})
    }
}

module.exports = jwtAdminMiddleware;