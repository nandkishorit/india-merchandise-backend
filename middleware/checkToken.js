const { verify } = require('jsonwebtoken');

module.exports = {
    checkToken : (req, res, next) => {
        console.log('reques......',req);
        let token = req.get("authorization");
        console.log('token......',token);
        if(token) {
            token = token.slice(7);
            verify(token, process.env.KEY, (err, decoded) => {
                if (err) {
                    return res.json({
                        status : 0,
                        message : 'Invalid token'
                    })
                } else {
                    next();
                }
            })
        } else {
            return res.json({
                status : 0,
                message : 'Access denied unauthorize user'
            })
        }
    }
}
