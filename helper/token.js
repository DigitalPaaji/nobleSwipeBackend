import JWT from "jsonwebtoken"

const JWT_SECRET= `${process.env.JWT_SECRET}`

export const creatToken=async(id)=>{
const token = await JWT.sign({id},JWT_SECRET,{expiresIn:"90d"});
return token

}

export const verifyToken= async(token)=>{
    const {id} = await JWT.verify(token,JWT_SECRET) ;
    return id
}