import {nanoid} from "nanoid";
import jwt from 'jsonwebtoken';

export default defineEventHandler((event) => {
    return  jwt.sign(
        {
            sub: `${process.env.WK_API_KEY}:${process.env.WK_USER_ID}`,
            jti: nanoid()
        },
        process.env.WK_JWT_PRIVATE_KEY!,
        {
            algorithm: 'RS256',
            expiresIn: '2m'
        }
    );
})

