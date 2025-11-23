exports.authBearer = (req, res, next) => {
    const bearer = req.headers.authorization;
  
    if (!bearer) {
      return res.status(401).json({ message: "Token tidak ada" });
    }
  
    if (bearer !== "Bearer 12345TOKENRAHASIA") {
      return res.status(401).json({ message: "Token salah" });
    }
  
    next();
  };
  