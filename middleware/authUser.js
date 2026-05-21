// import jwt from 'jsonwebtoken'

// // user authentication middleware
// const authUser = async (req, res, next) => {
//     try {
//         let token = req.headers.authorization;

//         if (!token || !token.startsWith("Bearer ")) {
//             return res.json({ success: false, message: 'Not Authorized, Login Again' });
//         }

//         token = token.split(" ")[1]; // extract actual token

//         const decoded = jwt.verify(token, process.env.JWT_SECRET);

//         req.body.userId = decoded.id;

//         next();
//     } catch (error) {
//         console.log(error);
//         res.json({ success: false, message: "Invalid signature" });
//     }
// }

// export default authUser;



import jwt from 'jsonwebtoken'

// user authentication middleware
const authUser = async (req, res, next) => {
    try {
        
        let token = req.headers.authorization;

        // console.log("AUTH HEADER:", token); // 🔍 debug

        // console.log("VERIFY SECRET:", process.env.JWT_SECRET);
        
        if (!token || !token.startsWith("Bearer ")) {
            return res.status(401).json({ success: false, message: 'Not Authorized, Login Again' });
        }

        token = token.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.body.userId = decoded.id;
        
        next();
    } catch (error) {
        console.log("JWT ERROR:", error.message);
        return res.status(401).json({ success: false, message: "Invalid or Expired Token" });
    }
}

export default authUser;