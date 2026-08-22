import jwt from "jsonwebtoken";


const protect = (req, res, next) => {

    try {

        const authHeader =
            req.headers.authorization;


        if (!authHeader) {

            return res.status(401).json({

                success: false,

                message:
                    "Authorization token required"

            });

        }


        if (
            !authHeader.startsWith("Bearer ")
        ) {

            return res.status(401).json({

                success: false,

                message:
                    "Invalid authorization format"

            });

        }


        const token =
            authHeader.substring(7);


        if (!token) {

            return res.status(401).json({

                success: false,

                message:
                    "Token missing"

            });

        }


        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );


        req.user =
            decoded;


        next();


    } catch (error) {

        return res.status(401).json({

            success: false,

            message:
                "Invalid or expired token"

        });

    }

};


const adminOnly = (
    req,
    res,
    next
) => {

    if (!req.user) {

        return res.status(401).json({

            success: false,

            message:
                "Not authenticated"

        });

    }


    if (
        req.user.role !== "admin"
    ) {

        return res.status(403).json({

            success: false,

            message:
                "Admin access required"

        });

    }


    next();

};


export {
    protect,
    adminOnly
};