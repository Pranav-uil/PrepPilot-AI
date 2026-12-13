import User from "../models/user.model.js"
import genToken from "../config/token.js"
export const googleAuth = async (req, res) => {
    try {
        const {name, email} = req.body
        let user = await User.findOne({email})
        if(!user) {
            user = await User.create({
                name,
                email
            })
        }
       let token = await genToken(user._id)  
       // res.cookie() in Express.js is used to send a cookie from the backend to the user's browser.
       res.cookie("token", token, {
        httpOnly:true,
        // secure: true → Browser sends the cookie only over HTTPS mot HTTP.  Because HTTPS encrypts communication between the browser and server, reducing the risk of cookie theft during transmission.
        secure:true,
        // If your frontend and backend are deployed on different sites (cross-site), you generally need: sameSite: "none"
        sameSite:"none",
        // It defines how long a cookie will remain valid in the browser before it expires. JavaScript cookie maxAge is measured in milliseconds.
        maxAge:7*24*60*60*1000
       })

       return res.status(200).json(user)
    } catch (error) {
        return res.status(500).json({message: `google auth error : ${error}`})
    }
}

// export const logOut = async (req, res) => {
//     try {
//         await res.clearCookie("token")
//     return res.status(200).json({message:"LogOut Successfully"})
//     } catch (error) {
//         return res.status(500).json({message:`Logout error : ${error}`})
//     }
// }


export const logOut = async (req, res) => {
    try {
        res.clearCookie("token", {
            httpOnly: true,
            secure: true,
            sameSite: "none",
        })
        return res.status(200).json({message:"LogOut Successfully"})
    } catch (error) {
        return res.status(500).json({message:`Logout error : ${error}`})
    }
}
